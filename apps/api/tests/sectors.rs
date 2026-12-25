use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use byteshift_api::http;
use serde_json::Value;
use sqlx::PgPool;
use tower::ServiceExt;

async fn request(pool: &PgPool, path: &str) -> (StatusCode, Value) {
    let response = http::router(pool.clone())
        .oneshot(Request::builder().uri(path).body(Body::empty()).unwrap())
        .await
        .unwrap();
    let status = response.status();
    let bytes = axum::body::to_bytes(response.into_body(), usize::MAX)
        .await
        .unwrap();
    (status, serde_json::from_slice(&bytes).unwrap())
}

#[sqlx::test(migrations = "./migrations")]
async fn only_published_revision_is_public(pool: PgPool) {
    sqlx::query("INSERT INTO sector_entries (slug) VALUES ('cloud')")
        .execute(&pool)
        .await
        .unwrap();
    let first: i64 = sqlx::query_scalar("INSERT INTO sector_revisions (slug, revision_number, name, summary, problem, technology_focus, development_status) VALUES ('cloud', 1, 'ByteShift Cloud', 'Ringkasan pertama', 'Masalah pertama', 'Fokus pertama', 'exploring') RETURNING id")
        .fetch_one(&pool).await.unwrap();

    let (status, body) = request(&pool, "/api/v1/sectors").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body, serde_json::json!([]));

    sqlx::query("UPDATE sector_entries SET published_revision_id = $1 WHERE slug = 'cloud'")
        .bind(first)
        .execute(&pool)
        .await
        .unwrap();
    let (status, body) = request(&pool, "/api/v1/sectors/cloud").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["summary"], "Ringkasan pertama");

    let second: i64 = sqlx::query_scalar("INSERT INTO sector_revisions (slug, revision_number, name, summary, problem, technology_focus, development_status) VALUES ('cloud', 2, 'ByteShift Cloud', 'Draf kedua', 'Masalah kedua', 'Fokus kedua', 'building') RETURNING id")
        .fetch_one(&pool).await.unwrap();
    let (_, body) = request(&pool, "/api/v1/sectors/cloud").await;
    assert_eq!(body["summary"], "Ringkasan pertama");

    sqlx::query("UPDATE sector_entries SET published_revision_id = $1 WHERE slug = 'cloud'")
        .bind(second)
        .execute(&pool)
        .await
        .unwrap();
    let (_, body) = request(&pool, "/api/v1/sectors/cloud").await;
    assert_eq!(body["summary"], "Draf kedua");

    let event_count: i64 =
        sqlx::query_scalar("SELECT COUNT(*) FROM sector_publication_events WHERE slug = 'cloud'")
            .fetch_one(&pool)
            .await
            .unwrap();
    assert_eq!(event_count, 2);

    let update_result = sqlx::query("UPDATE sector_revisions SET summary = 'Diubah' WHERE id = $1")
        .bind(first)
        .execute(&pool)
        .await;
    assert!(
        update_result.is_err(),
        "published revisions must be immutable"
    );
}

#[sqlx::test(migrations = "./migrations")]
async fn unknown_or_draft_sector_returns_not_found(pool: PgPool) {
    let response = http::router(pool)
        .oneshot(
            Request::builder()
                .uri("/api/v1/sectors/cloud")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::NOT_FOUND);
}
