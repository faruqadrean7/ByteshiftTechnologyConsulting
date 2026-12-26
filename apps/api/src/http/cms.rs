use argon2::{Argon2, PasswordHash, PasswordHasher, PasswordVerifier, password_hash::SaltString};
use axum::{
    Json,
    extract::{Path, Query, State},
    http::{HeaderMap, StatusCode, header},
    response::{IntoResponse, Response},
};
use rand::{RngCore, rngs::OsRng};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sha2::{Digest, Sha256};
use sqlx::{FromRow, PgPool, Row};

fn error(e: sqlx::Error) -> StatusCode {
    eprintln!("CMS database error: {e}");
    StatusCode::INTERNAL_SERVER_ERROR
}
fn hash(s: &str) -> String {
    hex::encode(Sha256::digest(s.as_bytes()))
}
fn env_bool(name: &str) -> bool {
    std::env::var(name).map(|v| v == "true").unwrap_or(false)
}
fn valid_locale(s: &str) -> bool {
    s == "id" || s == "en"
}
fn valid_kind_slug(k: &str, s: &str) -> bool {
    (k == "page"
        && matches!(
            s,
            "home" | "about" | "solutions" | "insights" | "contact" | "privacy"
        ))
        || (k == "article"
            && s.len() <= 100
            && !s.is_empty()
            && s.bytes()
                .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-')
            && !s.starts_with('-')
            && !s.ends_with('-')
            && !s.contains("--"))
}
#[derive(Deserialize)]
pub struct Locale {
    #[serde(default = "default_locale")]
    pub locale: String,
}
fn default_locale() -> String {
    "id".into()
}
#[derive(Deserialize)]
pub struct ListFilter {
    pub kind: Option<String>,
    pub locale: Option<String>,
}
#[derive(FromRow, Serialize, Clone)]
pub struct Content {
    pub kind: String,
    pub slug: String,
    pub locale: String,
    pub revision_number: i32,
    pub title: String,
    pub summary: String,
    pub body: Value,
    pub seo_title: String,
    pub seo_description: String,
    pub category: String,
    pub attribution: String,
    pub status: String,
    pub published_at: Option<String>,
    pub published_revision_number: Option<i32>,
    pub review_note: String,
}
const CONTENT_SELECT: &str = "SELECT r.kind,r.slug,r.locale,r.revision_number,r.title,r.summary,r.body,r.seo_title,r.seo_description,r.category,r.attribution,r.status,r.published_at::text AS published_at,p.revision_number AS published_revision_number,r.review_note FROM cms_revisions r JOIN cms_entries e ON (e.kind,e.slug,e.locale)=(r.kind,r.slug,r.locale) LEFT JOIN cms_revisions p ON p.id=e.published_revision_id";
fn public_content(mut c: Content) -> Content {
    c.status = "published".into();
    c.review_note.clear();
    c
}
pub async fn public_page(
    Path(slug): Path<String>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
) -> Result<Json<Content>, StatusCode> {
    public_one(&db, "page", &slug, &q.locale).await
}
pub async fn public_article(
    Path(slug): Path<String>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
) -> Result<Json<Content>, StatusCode> {
    public_one(&db, "article", &slug, &q.locale).await
}
async fn public_one(db: &PgPool, k: &str, s: &str, l: &str) -> Result<Json<Content>, StatusCode> {
    if !valid_kind_slug(k, s) || !valid_locale(l) {
        return Err(StatusCode::NOT_FOUND);
    }
    let sql = format!(
        "{CONTENT_SELECT} WHERE r.kind=$1 AND r.slug=$2 AND r.locale=$3 AND r.id=e.published_revision_id"
    );
    let c = sqlx::query_as::<_, Content>(&sql)
        .bind(k)
        .bind(s)
        .bind(l)
        .fetch_optional(db)
        .await
        .map_err(error)?
        .ok_or(StatusCode::NOT_FOUND)?;
    Ok(Json(public_content(c)))
}
pub async fn public_articles(
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
) -> Result<Json<Vec<Content>>, StatusCode> {
    if !valid_locale(&q.locale) {
        return Err(StatusCode::BAD_REQUEST);
    }
    let sql = format!(
        "{CONTENT_SELECT} WHERE r.kind='article' AND r.locale=$1 AND r.id=e.published_revision_id ORDER BY r.published_at DESC, r.id DESC LIMIT 100"
    );
    let rows = sqlx::query_as::<_, Content>(&sql)
        .bind(q.locale)
        .fetch_all(&db)
        .await
        .map_err(error)?;
    Ok(Json(rows.into_iter().map(public_content).collect()))
}
#[derive(Deserialize)]
pub struct Login {
    email: String,
    password: String,
}
#[derive(Serialize)]
pub struct User {
    email: String,
    role: String,
}
#[derive(FromRow)]
struct UserRecord {
    id: i64,
    email: String,
    role: String,
    password_hash: String,
}
fn write_origin(headers: &HeaderMap) -> Result<(), StatusCode> {
    if let Some(allowed) = std::env::var("ADMIN_ALLOWED_ORIGIN")
        .ok()
        .filter(|v| !v.trim().is_empty())
    {
        if headers.get(header::ORIGIN).and_then(|v| v.to_str().ok()) != Some(allowed.as_str()) {
            return Err(StatusCode::FORBIDDEN);
        }
    }
    Ok(())
}
async fn auth(db: &PgPool, headers: &HeaderMap, write: bool) -> Result<(i64, User), StatusCode> {
    if write {
        write_origin(headers)?
    }
    let cookie = headers
        .get(header::COOKIE)
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    let token = cookie
        .split(';')
        .map(str::trim)
        .find_map(|c| c.strip_prefix("bs_session="))
        .ok_or(StatusCode::UNAUTHORIZED)?;
    if token.len() != 64 || !token.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let row=sqlx::query("SELECT u.id,u.email,u.role FROM cms_sessions s JOIN cms_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()")
  .bind(hash(token)).fetch_optional(db).await.map_err(error)?.ok_or(StatusCode::UNAUTHORIZED)?;
    Ok((
        row.get("id"),
        User {
            email: row.get("email"),
            role: row.get("role"),
        },
    ))
}
pub async fn login(
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(input): Json<Login>,
) -> Result<Response, StatusCode> {
    write_origin(&headers)?;
    if rand::random::<u8>() == 0 {
        let _ = sqlx::query(
            "DELETE FROM cms_login_limits WHERE window_start < now() - interval '2 days'",
        )
        .execute(&db)
        .await;
        let _ = sqlx::query("DELETE FROM cms_sessions WHERE expires_at < now()")
            .execute(&db)
            .await;
    }
    let email = input.email.trim().to_ascii_lowercase();
    if email.len() > 254 || input.password.len() > 1024 {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let user = sqlx::query_as::<_, UserRecord>(
        "SELECT id,email,role,password_hash FROM cms_users WHERE email=$1",
    )
    .bind(email)
    .fetch_optional(&db)
    .await
    .map_err(error)?;
    let dummy = "$argon2id$v=19$m=19456,t=2,p=1$c29tZXNhbHQwMDAwMDAwMA$WE0KJYqX1pI1Kg4wCnFPpx6N5QVBCUJzY8ps9YvvPfQ";
    let verified = user
        .as_ref()
        .and_then(|u| PasswordHash::new(&u.password_hash).ok())
        .or_else(|| PasswordHash::new(dummy).ok())
        .map(|h| {
            Argon2::default()
                .verify_password(input.password.as_bytes(), &h)
                .is_ok()
        })
        .unwrap_or(false);
    let user = user.filter(|_| verified).ok_or(StatusCode::UNAUTHORIZED)?;
    let mut bytes = [0u8; 32];
    OsRng.fill_bytes(&mut bytes);
    let token = hex::encode(bytes);
    sqlx::query("INSERT INTO cms_sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '12 hours')")
  .bind(hash(&token)).bind(user.id).execute(&db).await.map_err(error)?;
    let secure = if env_bool("COOKIE_SECURE") {
        "; Secure"
    } else {
        ""
    };
    let cookie = format!(
        "bs_session={token}; Path=/api/v1/admin; HttpOnly; SameSite=Strict; Max-Age=43200{secure}"
    );
    Ok((
        [(header::SET_COOKIE, cookie)],
        Json(User {
            email: user.email,
            role: user.role,
        }),
    )
        .into_response())
}
pub async fn me(State(db): State<PgPool>, headers: HeaderMap) -> Result<Json<User>, StatusCode> {
    Ok(Json(auth(&db, &headers, false).await?.1))
}
pub async fn logout(State(db): State<PgPool>, headers: HeaderMap) -> Result<Response, StatusCode> {
    let (id, _) = auth(&db, &headers, true).await?;
    if let Some(token) = headers
        .get(header::COOKIE)
        .and_then(|v| v.to_str().ok())
        .unwrap_or("")
        .split(';')
        .map(str::trim)
        .find_map(|c| c.strip_prefix("bs_session="))
    {
        sqlx::query("DELETE FROM cms_sessions WHERE token_hash=$1 AND user_id=$2")
            .bind(hash(token))
            .bind(id)
            .execute(&db)
            .await
            .map_err(error)?;
    }
    let secure = if env_bool("COOKIE_SECURE") {
        "; Secure"
    } else {
        ""
    };
    Ok((
        StatusCode::NO_CONTENT,
        [(
            header::SET_COOKIE,
            format!(
                "bs_session=; Path=/api/v1/admin; HttpOnly; SameSite=Strict; Max-Age=0{secure}"
            ),
        )],
    )
        .into_response())
}
pub async fn admin_list(
    Query(q): Query<ListFilter>,
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Vec<Content>>, StatusCode> {
    auth(&db, &headers, false).await?;
    if q.kind
        .as_deref()
        .is_some_and(|k| k != "page" && k != "article")
        || q.locale.as_deref().is_some_and(|l| !valid_locale(l))
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let sql = format!(
        "{CONTENT_SELECT} WHERE r.id=(SELECT id FROM cms_revisions x WHERE (x.kind,x.slug,x.locale)=(r.kind,r.slug,r.locale) ORDER BY revision_number DESC LIMIT 1) AND ($1::text IS NULL OR r.kind=$1) AND ($2::text IS NULL OR r.locale=$2) ORDER BY r.kind,r.slug,r.locale LIMIT 200"
    );
    Ok(Json(
        sqlx::query_as::<_, Content>(&sql)
            .bind(q.kind)
            .bind(q.locale)
            .fetch_all(&db)
            .await
            .map_err(error)?,
    ))
}
pub async fn admin_one(
    Path((kind, slug)): Path<(String, String)>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Content>, StatusCode> {
    auth(&db, &headers, false).await?;
    if !valid_kind_slug(&kind, &slug) || !valid_locale(&q.locale) {
        return Err(StatusCode::NOT_FOUND);
    }
    let sql = format!(
        "{CONTENT_SELECT} WHERE r.kind=$1 AND r.slug=$2 AND r.locale=$3 ORDER BY r.revision_number DESC LIMIT 1"
    );
    Ok(Json(
        sqlx::query_as::<_, Content>(&sql)
            .bind(kind)
            .bind(slug)
            .bind(q.locale)
            .fetch_optional(&db)
            .await
            .map_err(error)?
            .ok_or(StatusCode::NOT_FOUND)?,
    ))
}
#[derive(Deserialize)]
pub struct ContentInput {
    title: String,
    summary: String,
    body: Value,
    #[serde(default)]
    seo_title: String,
    #[serde(default)]
    seo_description: String,
    #[serde(default)]
    category: String,
    #[serde(default)]
    attribution: String,
}
fn valid_content(i: &ContentInput, k: &str) -> bool {
    let n = |s: &str, max: usize| s.trim().len() > 0 && s.len() <= max;
    n(&i.title, 200)
        && n(&i.summary, 1000)
        && i.body.is_object()
        && i.body.to_string().len() <= 100_000
        && i.seo_title.len() <= 200
        && i.seo_description.len() <= 500
        && i.category.len() <= 100
        && i.attribution.len() <= 200
        && (k != "article" || n(&i.category, 100))
}
pub async fn save(
    Path((kind, slug)): Path<(String, String)>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<ContentInput>,
) -> Result<(StatusCode, Json<Content>), StatusCode> {
    let (uid, _) = auth(&db, &headers, true).await?;
    if !valid_kind_slug(&kind, &slug) || !valid_locale(&q.locale) || !valid_content(&i, &kind) {
        return Err(StatusCode::BAD_REQUEST);
    }
    let mut tx = db.begin().await.map_err(error)?;
    sqlx::query(
        "INSERT INTO cms_entries(kind,slug,locale) VALUES($1,$2,$3) ON CONFLICT DO NOTHING",
    )
    .bind(&kind)
    .bind(&slug)
    .bind(&q.locale)
    .execute(&mut *tx)
    .await
    .map_err(error)?;
    sqlx::query("SELECT 1 FROM cms_entries WHERE kind=$1 AND slug=$2 AND locale=$3 FOR UPDATE")
        .bind(&kind)
        .bind(&slug)
        .bind(&q.locale)
        .fetch_one(&mut *tx)
        .await
        .map_err(error)?;
    let n:i32=sqlx::query_scalar("SELECT coalesce(max(revision_number),0)+1 FROM cms_revisions WHERE kind=$1 AND slug=$2 AND locale=$3").bind(&kind).bind(&slug).bind(&q.locale).fetch_one(&mut *tx).await.map_err(error)?;
    let id:i64=sqlx::query_scalar("INSERT INTO cms_revisions(kind,slug,locale,revision_number,title,summary,body,seo_title,seo_description,category,attribution,author_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id")
  .bind(&kind).bind(&slug).bind(&q.locale).bind(n).bind(i.title.trim()).bind(i.summary.trim()).bind(i.body).bind(i.seo_title.trim()).bind(i.seo_description.trim()).bind(i.category.trim()).bind(i.attribution.trim()).bind(uid).fetch_one(&mut *tx).await.map_err(error)?;
    audit(&mut tx, uid, "draft", &kind, &slug, &q.locale, id).await?;
    tx.commit().await.map_err(error)?;
    let sql = format!("{CONTENT_SELECT} WHERE r.id=$1");
    Ok((
        StatusCode::CREATED,
        Json(
            sqlx::query_as::<_, Content>(&sql)
                .bind(id)
                .fetch_one(&db)
                .await
                .map_err(error)?,
        ),
    ))
}
async fn audit(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    uid: i64,
    action: &str,
    k: &str,
    s: &str,
    l: &str,
    id: i64,
) -> Result<(), StatusCode> {
    sqlx::query("INSERT INTO cms_audit(actor_id,action,kind,slug,locale,revision_id) VALUES($1,$2,$3,$4,$5,$6)").bind(uid).bind(action).bind(k).bind(s).bind(l).bind(id).execute(&mut **tx).await.map_err(error)?;
    Ok(())
}
#[derive(Deserialize)]
pub struct ReturnNote {
    note: String,
}
pub async fn submit(
    Path((k, s)): Path<(String, String)>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Content>, StatusCode> {
    transition(db, headers, k, s, q.locale, "submit", None).await
}
pub async fn publish(
    Path((k, s)): Path<(String, String)>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Content>, StatusCode> {
    transition(db, headers, k, s, q.locale, "publish", None).await
}
pub async fn return_revision(
    Path((k, s)): Path<(String, String)>,
    Query(q): Query<Locale>,
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(note): Json<ReturnNote>,
) -> Result<Json<Content>, StatusCode> {
    if note.note.trim().is_empty() || note.note.len() > 1000 {
        return Err(StatusCode::BAD_REQUEST);
    }
    transition(db, headers, k, s, q.locale, "return", Some(note.note)).await
}
async fn transition(
    db: PgPool,
    headers: HeaderMap,
    k: String,
    s: String,
    l: String,
    action: &str,
    note: Option<String>,
) -> Result<Json<Content>, StatusCode> {
    let (uid, user) = auth(&db, &headers, true).await?;
    if !valid_kind_slug(&k, &s) || !valid_locale(&l) {
        return Err(StatusCode::NOT_FOUND);
    }
    if action != "submit" && user.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    let mut tx = db.begin().await.map_err(error)?;
    let row=sqlx::query("SELECT r.id,r.status FROM cms_revisions r WHERE r.kind=$1 AND r.slug=$2 AND r.locale=$3 ORDER BY r.revision_number DESC LIMIT 1 FOR UPDATE")
 .bind(&k).bind(&s).bind(&l).fetch_optional(&mut *tx).await.map_err(error)?.ok_or(StatusCode::NOT_FOUND)?;
    let id: i64 = row.get("id");
    let status: &str = row.get("status");
    let allowed = match action {
        "submit" => status == "draft" || status == "returned",
        "publish" | "return" => status == "submitted",
        _ => false,
    };
    if !allowed {
        return Err(StatusCode::CONFLICT);
    }
    match action {
        "submit" => {
            sqlx::query("UPDATE cms_revisions SET status='submitted',submitted_at=now(),review_note='' WHERE id=$1").bind(id).execute(&mut *tx).await.map_err(error)?;
        }
        "publish" => {
            sqlx::query("UPDATE cms_revisions SET status='published',reviewer_id=$2,published_at=now() WHERE id=$1").bind(id).bind(uid).execute(&mut *tx).await.map_err(error)?;
            sqlx::query("UPDATE cms_entries SET published_revision_id=$4 WHERE kind=$1 AND slug=$2 AND locale=$3").bind(&k).bind(&s).bind(&l).bind(id).execute(&mut *tx).await.map_err(error)?;
        }
        _ => {
            sqlx::query("UPDATE cms_revisions SET status='returned',reviewer_id=$2,review_note=$3 WHERE id=$1").bind(id).bind(uid).bind(note.unwrap_or_default()).execute(&mut *tx).await.map_err(error)?;
        }
    }
    audit(&mut tx, uid, action, &k, &s, &l, id).await?;
    tx.commit().await.map_err(error)?;
    let sql = format!("{CONTENT_SELECT} WHERE r.id=$1");
    Ok(Json(
        sqlx::query_as::<_, Content>(&sql)
            .bind(id)
            .fetch_one(&db)
            .await
            .map_err(error)?,
    ))
}
pub async fn review(
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Vec<Content>>, StatusCode> {
    let (_, u) = auth(&db, &headers, false).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    let sql = format!(
        "{CONTENT_SELECT} WHERE r.status='submitted' AND r.id=(SELECT id FROM cms_revisions x WHERE (x.kind,x.slug,x.locale)=(r.kind,r.slug,r.locale) ORDER BY revision_number DESC LIMIT 1) ORDER BY r.submitted_at LIMIT 200"
    );
    Ok(Json(
        sqlx::query_as::<_, Content>(&sql)
            .fetch_all(&db)
            .await
            .map_err(error)?,
    ))
}
#[derive(Deserialize)]
pub struct ContactInput {
    name: String,
    email: String,
    whatsapp: String,
    topic: String,
    message: String,
}
#[derive(Serialize, FromRow)]
pub struct ContactMessage {
    id: i64,
    name: String,
    email: String,
    whatsapp: String,
    topic: String,
    message: String,
    status: String,
    note: String,
    created_at: String,
    updated_at: String,
}
fn valid_email(s: &str) -> bool {
    s.len() <= 254
        && s.len() >= 5
        && !s.contains(char::is_whitespace)
        && s.split_once('@')
            .is_some_and(|(a, b)| !a.is_empty() && b.contains('.') && !b.ends_with('.'))
}
fn valid_whatsapp(s: &str) -> bool {
    s.starts_with('+')
        && s.len() >= 9
        && s.len() <= 17
        && s[1..].bytes().all(|b| b.is_ascii_digit())
}
pub async fn contact(
    State(db): State<PgPool>,
    Json(i): Json<ContactInput>,
) -> Result<(StatusCode, Json<Value>), StatusCode> {
    if i.name.trim().is_empty()
        || i.name.len() > 120
        || !valid_email(&i.email)
        || !valid_whatsapp(&i.whatsapp)
        || i.topic.trim().is_empty()
        || i.topic.len() > 120
        || i.message.trim().len() < 10
        || i.message.len() > 5000
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    if rand::random::<u8>() == 0 {
        let _ = sqlx::query(
            "DELETE FROM contact_rate_limits WHERE window_start < now() - interval '2 days'",
        )
        .execute(&db)
        .await;
    }
    let key = hash(&format!("{}:{}", i.email.to_lowercase(), i.whatsapp));
    let mut tx = db.begin().await.map_err(error)?;
    let count:i32=sqlx::query_scalar("INSERT INTO contact_rate_limits(client_hash,window_start,count) VALUES($1,date_trunc('hour',now()),1) ON CONFLICT(client_hash,window_start) DO UPDATE SET count=contact_rate_limits.count+1 RETURNING count").bind(key).fetch_one(&mut *tx).await.map_err(error)?;
    if count > 5 {
        tx.commit().await.map_err(error)?;
        return Err(StatusCode::TOO_MANY_REQUESTS);
    }
    let id:i64=sqlx::query_scalar("INSERT INTO contact_messages(name,email,whatsapp,topic,message) VALUES($1,$2,$3,$4,$5) RETURNING id")
 .bind(i.name.trim()).bind(i.email.trim()).bind(i.whatsapp.trim()).bind(i.topic.trim()).bind(i.message.trim()).fetch_one(&mut *tx).await.map_err(error)?;
    tx.commit().await.map_err(error)?;
    Ok((
        StatusCode::CREATED,
        Json(serde_json::json!({"id":id,"status":"new"})),
    ))
}
const INBOX_SELECT: &str = "SELECT id,name,email,whatsapp,topic,message,status,note,created_at::text AS created_at,updated_at::text AS updated_at FROM contact_messages";
pub async fn inbox(
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Vec<ContactMessage>>, StatusCode> {
    auth(&db, &headers, false).await?;
    let sql = format!("{INBOX_SELECT} ORDER BY created_at DESC LIMIT 200");
    Ok(Json(
        sqlx::query_as::<_, ContactMessage>(&sql)
            .fetch_all(&db)
            .await
            .map_err(error)?,
    ))
}
#[derive(Deserialize)]
pub struct InboxUpdate {
    status: String,
    #[serde(default)]
    note: String,
}
pub async fn inbox_update(
    Path(id): Path<i64>,
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<InboxUpdate>,
) -> Result<Json<ContactMessage>, StatusCode> {
    auth(&db, &headers, true).await?;
    if !matches!(i.status.as_str(), "new" | "handling" | "done") || i.note.len() > 2000 {
        return Err(StatusCode::BAD_REQUEST);
    }
    let sql = format!(
        "UPDATE contact_messages SET status=$2,note=$3,updated_at=now() WHERE id=$1 RETURNING id,name,email,whatsapp,topic,message,status,note,created_at::text AS created_at,updated_at::text AS updated_at"
    );
    Ok(Json(
        sqlx::query_as::<_, ContactMessage>(&sql)
            .bind(id)
            .bind(i.status)
            .bind(i.note)
            .fetch_optional(&db)
            .await
            .map_err(error)?
            .ok_or(StatusCode::NOT_FOUND)?,
    ))
}
pub async fn bootstrap(db: &PgPool) -> Result<(), Box<dyn std::error::Error>> {
    let email = std::env::var("ADMIN_EMAIL")
        .ok()
        .filter(|v| !v.trim().is_empty());
    let password = std::env::var("ADMIN_PASSWORD")
        .ok()
        .filter(|v| !v.trim().is_empty());
    if email.is_some() != password.is_some() {
        return Err("ADMIN_EMAIL and ADMIN_PASSWORD must be set together".into());
    }
    if let (Some(email), Some(password)) = (email, password) {
        let email = email.trim().to_ascii_lowercase();
        if !valid_email(&email) || password.len() < 12 {
            return Err("invalid bootstrap admin credentials".into());
        }
        let count: i64 = sqlx::query_scalar("SELECT count(*) FROM cms_users")
            .fetch_one(db)
            .await?;
        if count == 0 {
            let salt = SaltString::generate(&mut OsRng);
            let hashed = Argon2::default()
                .hash_password(password.as_bytes(), &salt)
                .map_err(|_| "password hashing failed")?
                .to_string();
            sqlx::query("INSERT INTO cms_users(email,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT DO NOTHING").bind(email).bind(hashed).execute(db).await?;
        }
    }
    Ok(())
}

#[derive(FromRow, Serialize)]
pub struct Media {
    id: String,
    filename: String,
    mime_type: String,
    byte_size: i32,
    alt_text: String,
    license: String,
    created_at: String,
}
const MEDIA_SELECT: &str = "SELECT id,filename,mime_type,byte_size,alt_text,license,created_at::text AS created_at FROM cms_media";
fn media_dir() -> Result<std::path::PathBuf, StatusCode> {
    std::env::var("MEDIA_DIR")
        .map(std::path::PathBuf::from)
        .map_err(|_| StatusCode::SERVICE_UNAVAILABLE)
}
fn detected_mime(data: &[u8]) -> Option<&'static str> {
    if data.starts_with(&[137, 80, 78, 71, 13, 10, 26, 10]) {
        Some("image/png")
    } else if data.starts_with(&[255, 216, 255]) {
        Some("image/jpeg")
    } else if data.len() > 12 && &data[..4] == b"RIFF" && &data[8..12] == b"WEBP" {
        Some("image/webp")
    } else {
        None
    }
}
pub async fn media_list(
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Vec<Media>>, StatusCode> {
    auth(&db, &headers, false).await?;
    let sql = format!("{MEDIA_SELECT} ORDER BY created_at DESC LIMIT 200");
    Ok(Json(
        sqlx::query_as::<_, Media>(&sql)
            .fetch_all(&db)
            .await
            .map_err(error)?,
    ))
}
pub async fn media_upload(
    State(db): State<PgPool>,
    headers: HeaderMap,
    mut multipart: axum::extract::Multipart,
) -> Result<(StatusCode, Json<Media>), StatusCode> {
    let (uid, _) = auth(&db, &headers, true).await?;
    let mut filename = None;
    let mut bytes = None;
    let mut alt = None;
    let mut license = None;
    while let Some(field) = multipart
        .next_field()
        .await
        .map_err(|_| StatusCode::BAD_REQUEST)?
    {
        let name = field.name().unwrap_or("").to_owned();
        match name.as_str() {
            "file" => {
                let fname = field.file_name().unwrap_or("image").to_owned();
                if fname.len() > 200 {
                    return Err(StatusCode::BAD_REQUEST);
                }
                let data = field.bytes().await.map_err(|_| StatusCode::BAD_REQUEST)?;
                if data.is_empty() || data.len() > 2_097_152 {
                    return Err(StatusCode::PAYLOAD_TOO_LARGE);
                }
                filename = Some(fname);
                bytes = Some(data);
            }
            "alt_text" => alt = Some(field.text().await.map_err(|_| StatusCode::BAD_REQUEST)?),
            "license" => license = Some(field.text().await.map_err(|_| StatusCode::BAD_REQUEST)?),
            _ => return Err(StatusCode::BAD_REQUEST),
        }
    }
    let bytes = bytes.ok_or(StatusCode::BAD_REQUEST)?;
    let filename = filename.ok_or(StatusCode::BAD_REQUEST)?;
    let alt = alt.ok_or(StatusCode::BAD_REQUEST)?;
    let license = license.ok_or(StatusCode::BAD_REQUEST)?;
    if alt.trim().is_empty() || alt.len() > 500 || license.trim().is_empty() || license.len() > 500
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let mime = detected_mime(&bytes).ok_or(StatusCode::UNSUPPORTED_MEDIA_TYPE)?;
    let mut idbytes = [0u8; 16];
    OsRng.fill_bytes(&mut idbytes);
    let id = hex::encode(idbytes);
    let dir = media_dir()?;
    tokio::fs::create_dir_all(&dir)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let path = dir.join(&id);
    let temp = dir.join(format!(".{id}.tmp"));
    tokio::fs::write(&temp, &bytes)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    tokio::fs::rename(&temp, &path)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let result=sqlx::query("INSERT INTO cms_media(id,filename,mime_type,byte_size,alt_text,license,uploaded_by) VALUES($1,$2,$3,$4,$5,$6,$7)")
 .bind(&id).bind(filename).bind(mime).bind(bytes.len() as i32).bind(alt.trim()).bind(license.trim()).bind(uid).execute(&db).await;
    if let Err(e) = result {
        let _ = tokio::fs::remove_file(path).await;
        return Err(error(e));
    }
    let sql = format!("{MEDIA_SELECT} WHERE id=$1");
    Ok((
        StatusCode::CREATED,
        Json(
            sqlx::query_as::<_, Media>(&sql)
                .bind(id)
                .fetch_one(&db)
                .await
                .map_err(error)?,
        ),
    ))
}
pub async fn media_get(
    Path(id): Path<String>,
    State(db): State<PgPool>,
) -> Result<Response, StatusCode> {
    if id.len() != 32 || !id.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err(StatusCode::NOT_FOUND);
    }
    let mime: Option<String> = sqlx::query_scalar("SELECT mime_type FROM cms_media WHERE id=$1")
        .bind(&id)
        .fetch_optional(&db)
        .await
        .map_err(error)?;
    let mime = mime.ok_or(StatusCode::NOT_FOUND)?;
    let data = tokio::fs::read(media_dir()?.join(&id))
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;
    Ok((
        [
            (header::CONTENT_TYPE, mime),
            (
                header::CACHE_CONTROL,
                "public, max-age=31536000, immutable".into(),
            ),
            (header::X_CONTENT_TYPE_OPTIONS, "nosniff".into()),
        ],
        data,
    )
        .into_response())
}
pub async fn media_delete(
    Path(id): Path<String>,
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<StatusCode, StatusCode> {
    let (_, u) = auth(&db, &headers, true).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    if id.len() != 32 || !id.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err(StatusCode::NOT_FOUND);
    }
    // Content embeds media IDs as values; prevent deletion while any revision references one.
    let used: i64 = sqlx::query_scalar(
        "SELECT count(*) FROM cms_revisions WHERE body::text LIKE '%' || $1 || '%'",
    )
    .bind(&id)
    .fetch_one(&db)
    .await
    .map_err(error)?;
    if used > 0 {
        return Err(StatusCode::CONFLICT);
    }
    let rows = sqlx::query("DELETE FROM cms_media WHERE id=$1")
        .bind(&id)
        .execute(&db)
        .await
        .map_err(error)?
        .rows_affected();
    if rows == 0 {
        return Err(StatusCode::NOT_FOUND);
    }
    let _ = tokio::fs::remove_file(media_dir()?.join(id)).await;
    Ok(StatusCode::NO_CONTENT)
}

#[derive(Deserialize)]
pub struct PasswordChange {
    current_password: String,
    new_password: String,
}
pub async fn change_password(
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<PasswordChange>,
) -> Result<StatusCode, StatusCode> {
    let (uid, _) = auth(&db, &headers, true).await?;
    if i.new_password.len() < 12 || i.new_password.len() > 1024 {
        return Err(StatusCode::BAD_REQUEST);
    }
    let old: String = sqlx::query_scalar("SELECT password_hash FROM cms_users WHERE id=$1")
        .bind(uid)
        .fetch_one(&db)
        .await
        .map_err(error)?;
    let parsed = PasswordHash::new(&old).map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    if Argon2::default()
        .verify_password(i.current_password.as_bytes(), &parsed)
        .is_err()
    {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let salt = SaltString::generate(&mut OsRng);
    let new = Argon2::default()
        .hash_password(i.new_password.as_bytes(), &salt)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .to_string();
    let mut tx = db.begin().await.map_err(error)?;
    sqlx::query("UPDATE cms_users SET password_hash=$2 WHERE id=$1")
        .bind(uid)
        .bind(new)
        .execute(&mut *tx)
        .await
        .map_err(error)?;
    sqlx::query("DELETE FROM cms_sessions WHERE user_id=$1")
        .bind(uid)
        .execute(&mut *tx)
        .await
        .map_err(error)?;
    tx.commit().await.map_err(error)?;
    Ok(StatusCode::NO_CONTENT)
}
#[derive(FromRow, Serialize)]
pub struct AdminUser {
    id: i64,
    email: String,
    role: String,
    created_at: String,
}
#[derive(Deserialize)]
pub struct CreateUser {
    email: String,
    password: String,
    role: String,
}
#[derive(Deserialize)]
pub struct UpdateUser {
    role: String,
}
pub async fn users(
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Vec<AdminUser>>, StatusCode> {
    let (_, u) = auth(&db, &headers, false).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    Ok(Json(sqlx::query_as::<_,AdminUser>("SELECT id,email,role,created_at::text AS created_at FROM cms_users ORDER BY id LIMIT 200").fetch_all(&db).await.map_err(error)?))
}
pub async fn create_user(
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<CreateUser>,
) -> Result<(StatusCode, Json<AdminUser>), StatusCode> {
    let (_, u) = auth(&db, &headers, true).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    let email = i.email.trim().to_ascii_lowercase();
    if !valid_email(&email)
        || i.password.len() < 12
        || i.password.len() > 1024
        || !matches!(i.role.as_str(), "admin" | "editor")
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let salt = SaltString::generate(&mut OsRng);
    let password = Argon2::default()
        .hash_password(i.password.as_bytes(), &salt)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .to_string();
    let row=sqlx::query_as::<_,AdminUser>("INSERT INTO cms_users(email,password_hash,role) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id,email,role,created_at::text AS created_at")
 .bind(email).bind(password).bind(i.role).fetch_optional(&db).await.map_err(error)?.ok_or(StatusCode::CONFLICT)?;
    Ok((StatusCode::CREATED, Json(row)))
}
pub async fn update_user(
    Path(id): Path<i64>,
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<UpdateUser>,
) -> Result<Json<AdminUser>, StatusCode> {
    let (uid, u) = auth(&db, &headers, true).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    if !matches!(i.role.as_str(), "admin" | "editor") {
        return Err(StatusCode::BAD_REQUEST);
    }
    if uid == id && i.role != "admin" {
        return Err(StatusCode::CONFLICT);
    }
    let row=sqlx::query_as::<_,AdminUser>("UPDATE cms_users SET role=$2 WHERE id=$1 RETURNING id,email,role,created_at::text AS created_at").bind(id).bind(i.role).fetch_optional(&db).await.map_err(error)?.ok_or(StatusCode::NOT_FOUND)?;
    Ok(Json(row))
}
#[derive(FromRow, Serialize, Deserialize)]
pub struct Settings {
    contact_email: String,
    whatsapp_url: String,
    site_title: String,
    site_description: String,
}
const SETTINGS_SELECT: &str = "SELECT contact_email,whatsapp_url,site_title,site_description FROM cms_settings WHERE singleton=true";
pub async fn public_settings(State(db): State<PgPool>) -> Result<Json<Settings>, StatusCode> {
    Ok(Json(
        sqlx::query_as::<_, Settings>(SETTINGS_SELECT)
            .fetch_one(&db)
            .await
            .map_err(error)?,
    ))
}
pub async fn admin_settings(
    State(db): State<PgPool>,
    headers: HeaderMap,
) -> Result<Json<Settings>, StatusCode> {
    auth(&db, &headers, false).await?;
    public_settings(State(db)).await
}
pub async fn update_settings(
    State(db): State<PgPool>,
    headers: HeaderMap,
    Json(i): Json<Settings>,
) -> Result<Json<Settings>, StatusCode> {
    let (_, u) = auth(&db, &headers, true).await?;
    if u.role != "admin" {
        return Err(StatusCode::FORBIDDEN);
    }
    if (!i.contact_email.is_empty() && !valid_email(&i.contact_email))
        || i.whatsapp_url.len() > 500
        || (!i.whatsapp_url.is_empty() && !i.whatsapp_url.starts_with("https://wa.me/"))
        || i.site_title.trim().is_empty()
        || i.site_title.len() > 200
        || i.site_description.len() > 500
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    sqlx::query("UPDATE cms_settings SET contact_email=$1,whatsapp_url=$2,site_title=$3,site_description=$4,updated_at=now() WHERE singleton=true")
 .bind(i.contact_email.trim()).bind(i.whatsapp_url.trim()).bind(i.site_title.trim()).bind(i.site_description.trim()).execute(&db).await.map_err(error)?;
    public_settings(State(db)).await
}
