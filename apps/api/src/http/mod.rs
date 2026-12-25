mod health;
mod sectors;

use axum::{Router, routing::get};
use sqlx::PgPool;

pub fn router(pool: PgPool) -> Router {
    Router::new()
        .route("/api/health", get(health::get_health))
        .route("/api/v1/sectors", get(sectors::list))
        .route("/api/v1/sectors/{slug}", get(sectors::get))
        .with_state(pool)
}
