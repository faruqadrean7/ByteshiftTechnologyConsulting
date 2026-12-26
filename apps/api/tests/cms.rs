use axum::{
    body::Body,
    http::{Request, StatusCode, header},
};
use byteshift_api::http;
use serde_json::{Value, json};
use sqlx::PgPool;
use tower::ServiceExt;

async fn call(
    db: &PgPool,
    method: &str,
    path: &str,
    body: Value,
    cookie: Option<&str>,
) -> (StatusCode, Value, Option<String>) {
    let mut req = Request::builder()
        .method(method)
        .uri(path)
        .header(header::CONTENT_TYPE, "application/json");
    if let Some(cookie) = cookie {
        req = req.header(header::COOKIE, cookie)
    }
    let response = http::router(db.clone())
        .oneshot(req.body(Body::from(body.to_string())).unwrap())
        .await
        .unwrap();
    let status = response.status();
    let set_cookie = response
        .headers()
        .get(header::SET_COOKIE)
        .and_then(|v| v.to_str().ok())
        .map(str::to_owned);
    let bytes = axum::body::to_bytes(response.into_body(), usize::MAX)
        .await
        .unwrap();
    let body = serde_json::from_slice(&bytes).unwrap_or(Value::Null);
    (status, body, set_cookie)
}
async fn setup(db: &PgPool) -> String {
    use argon2::{Argon2, PasswordHasher, password_hash::SaltString};
    use rand::rngs::OsRng;
    let hashed = Argon2::default()
        .hash_password(b"a secure test password", &SaltString::generate(&mut OsRng))
        .unwrap()
        .to_string();
    sqlx::query(
        "INSERT INTO cms_users(email,password_hash,role) VALUES('owner@example.com',$1,'admin')",
    )
    .bind(hashed)
    .execute(db)
    .await
    .unwrap();
    let (status, _, cookie) = call(
        db,
        "POST",
        "/api/v1/admin/login",
        json!({"email":"owner@example.com","password":"a secure test password"}),
        None,
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    cookie.unwrap().split(';').next().unwrap().to_string()
}
#[sqlx::test(migrations = "./migrations")]
async fn draft_stays_private_until_admin_publishes(db: PgPool) {
    let cookie = setup(&db).await;
    let payload = json!({"title":"Home","summary":"First summary","body":{"heroTitle":"First"}});
    let (status, _, _) = call(
        &db,
        "POST",
        "/api/v1/admin/content/page/home?locale=id",
        payload.clone(),
        Some(&cookie),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED);
    assert_eq!(
        call(
            &db,
            "GET",
            "/api/v1/pages/home?locale=id",
            Value::Null,
            None
        )
        .await
        .0,
        StatusCode::NOT_FOUND
    );
    assert_eq!(
        call(
            &db,
            "GET",
            "/api/v1/admin/content/page/home?locale=id",
            Value::Null,
            None
        )
        .await
        .0,
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        call(
            &db,
            "POST",
            "/api/v1/admin/content/page/home/submit?locale=id",
            Value::Null,
            Some(&cookie)
        )
        .await
        .0,
        StatusCode::OK
    );
    assert_eq!(
        call(
            &db,
            "POST",
            "/api/v1/admin/content/page/home/publish?locale=id",
            Value::Null,
            Some(&cookie)
        )
        .await
        .0,
        StatusCode::OK
    );
    let (_, body, _) = call(
        &db,
        "GET",
        "/api/v1/pages/home?locale=id",
        Value::Null,
        None,
    )
    .await;
    assert_eq!(body["body"]["heroTitle"], "First");
    let (_, _, _) = call(
        &db,
        "POST",
        "/api/v1/admin/content/page/home?locale=id",
        json!({"title":"Home","summary":"Second summary","body":{"heroTitle":"Second"}}),
        Some(&cookie),
    )
    .await;
    let (_, body, _) = call(
        &db,
        "GET",
        "/api/v1/pages/home?locale=id",
        Value::Null,
        None,
    )
    .await;
    assert_eq!(body["body"]["heroTitle"], "First");
    assert_eq!(body["revision_number"], 1);
}
#[sqlx::test(migrations = "./migrations")]
async fn contact_requires_whatsapp_and_is_private(db: PgPool) {
    let (_,_,_)=call(&db,"POST","/api/v1/contact",json!({"name":"Ada","email":"ada@example.com","whatsapp":"","topic":"Hello","message":"A useful message"}),None).await;
    let (status,_,_)=call(&db,"POST","/api/v1/contact",json!({"name":"Ada","email":"ada@example.com","whatsapp":"+628123456789","topic":"Hello","message":"A useful message"}),None).await;
    assert_eq!(status, StatusCode::CREATED);
    assert_eq!(
        call(&db, "GET", "/api/v1/admin/inbox", Value::Null, None)
            .await
            .0,
        StatusCode::UNAUTHORIZED
    );
    let cookie = setup(&db).await;
    let (_, messages, _) = call(
        &db,
        "GET",
        "/api/v1/admin/inbox",
        Value::Null,
        Some(&cookie),
    )
    .await;
    assert_eq!(messages.as_array().unwrap().len(), 1);
    assert_eq!(messages[0]["whatsapp"], "+628123456789");
}
#[sqlx::test(migrations = "./migrations")]
async fn editor_cannot_publish_or_change_settings(db: PgPool) {
    use argon2::{Argon2, PasswordHasher, password_hash::SaltString};
    use rand::rngs::OsRng;
    let hashed = Argon2::default()
        .hash_password(
            b"another secure password",
            &SaltString::generate(&mut OsRng),
        )
        .unwrap()
        .to_string();
    sqlx::query(
        "INSERT INTO cms_users(email,password_hash,role) VALUES('editor@example.com',$1,'editor')",
    )
    .bind(hashed)
    .execute(&db)
    .await
    .unwrap();
    let (_, _, cookie) = call(
        &db,
        "POST",
        "/api/v1/admin/login",
        json!({"email":"editor@example.com","password":"another secure password"}),
        None,
    )
    .await;
    let cookie = cookie.unwrap().split(';').next().unwrap().to_string();
    assert_eq!(
        call(
            &db,
            "POST",
            "/api/v1/admin/content/page/home?locale=en",
            json!({"title":"Home","summary":"Summary","body":{"heroTitle":"Hello"}}),
            Some(&cookie)
        )
        .await
        .0,
        StatusCode::CREATED
    );
    assert_eq!(
        call(
            &db,
            "POST",
            "/api/v1/admin/content/page/home/submit?locale=en",
            Value::Null,
            Some(&cookie)
        )
        .await
        .0,
        StatusCode::OK
    );
    assert_eq!(
        call(
            &db,
            "POST",
            "/api/v1/admin/content/page/home/publish?locale=en",
            Value::Null,
            Some(&cookie)
        )
        .await
        .0,
        StatusCode::FORBIDDEN
    );
    assert_eq!(call(&db,"PUT","/api/v1/admin/settings",json!({"contact_email":"","whatsapp_url":"","site_title":"ByteShift Technology","site_description":""}),Some(&cookie)).await.0,StatusCode::FORBIDDEN);
    assert_eq!(
        call(
            &db,
            "GET",
            "/api/v1/pages/home?locale=en",
            Value::Null,
            None
        )
        .await
        .0,
        StatusCode::NOT_FOUND
    );
}
#[sqlx::test(migrations = "./migrations")]
async fn upload_requires_auth_and_serves_stored_image(db: PgPool) {
    let cookie = setup(&db).await;
    let dir = std::env::temp_dir().join(format!("byteshift-media-test-{}", rand::random::<u64>()));
    // This test process alone reads MEDIA_DIR; other tests do not use media storage.
    unsafe { std::env::set_var("MEDIA_DIR", &dir) };
    let png=hex::decode("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000b49444154789c636000020000050001a5f645400000000049454e44ae426082").unwrap();
    let boundary = "byteshift-test-boundary";
    let mut body = Vec::new();
    for (name, value) in [("alt_text", "Blue mark"), ("license", "Owned")] {
        body.extend_from_slice(
            format!(
                "--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"\r\n\r\n{value}\r\n"
            )
            .as_bytes(),
        );
    }
    body.extend_from_slice(format!("--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"mark.png\"\r\nContent-Type: image/png\r\n\r\n").as_bytes());
    body.extend_from_slice(&png);
    body.extend_from_slice(format!("\r\n--{boundary}--\r\n").as_bytes());
    let req = Request::builder()
        .method("POST")
        .uri("/api/v1/admin/media")
        .header(header::COOKIE, &cookie)
        .header(
            header::CONTENT_TYPE,
            format!("multipart/form-data; boundary={boundary}"),
        )
        .body(Body::from(body))
        .unwrap();
    let response = http::router(db.clone()).oneshot(req).await.unwrap();
    assert_eq!(response.status(), StatusCode::CREATED);
    let bytes = axum::body::to_bytes(response.into_body(), usize::MAX)
        .await
        .unwrap();
    let media: Value = serde_json::from_slice(&bytes).unwrap();
    let id = media["id"].as_str().unwrap();
    let req = Request::builder()
        .uri(format!("/api/v1/media/{id}"))
        .body(Body::empty())
        .unwrap();
    let response = http::router(db).oneshot(req).await.unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let bytes = axum::body::to_bytes(response.into_body(), usize::MAX)
        .await
        .unwrap();
    assert_eq!(&bytes[..], &png);
    let _ = tokio::fs::remove_dir_all(dir).await;
}
