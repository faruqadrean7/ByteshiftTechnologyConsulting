mod cms;
mod health;
mod sectors;

use axum::{
    Router,
    routing::{get, patch, post},
};
use sqlx::PgPool;

pub fn router(pool: PgPool) -> Router {
    Router::new()
        .route("/api/health", get(health::get_health))
        .route("/api/v1/sectors", get(sectors::list))
        .route("/api/v1/sectors/{slug}", get(sectors::get))
        .route("/api/v1/pages/{slug}", get(cms::public_page))
        .route("/api/v1/articles", get(cms::public_articles))
        .route("/api/v1/articles/{slug}", get(cms::public_article))
        .route("/api/v1/contact", post(cms::contact))
        .route("/api/v1/settings", get(cms::public_settings))
        .route(
            "/api/v1/admin/settings",
            get(cms::admin_settings).put(cms::update_settings),
        )
        .route("/api/v1/media/{id}", get(cms::media_get))
        .route(
            "/api/v1/admin/media",
            get(cms::media_list).post(cms::media_upload),
        )
        .route(
            "/api/v1/admin/media/{id}",
            axum::routing::delete(cms::media_delete),
        )
        .route("/api/v1/admin/login", post(cms::login))
        .route("/api/v1/admin/me", get(cms::me))
        .route("/api/v1/admin/logout", post(cms::logout))
        .route("/api/v1/admin/change-password", post(cms::change_password))
        .route(
            "/api/v1/admin/users",
            get(cms::users).post(cms::create_user),
        )
        .route("/api/v1/admin/users/{id}", patch(cms::update_user))
        .route("/api/v1/admin/content", get(cms::admin_list))
        .route(
            "/api/v1/admin/content/{kind}/{slug}",
            get(cms::admin_one).post(cms::save),
        )
        .route(
            "/api/v1/admin/content/{kind}/{slug}/submit",
            post(cms::submit),
        )
        .route(
            "/api/v1/admin/content/{kind}/{slug}/publish",
            post(cms::publish),
        )
        .route(
            "/api/v1/admin/content/{kind}/{slug}/return",
            post(cms::return_revision),
        )
        .route("/api/v1/admin/review", get(cms::review))
        .route("/api/v1/admin/inbox", get(cms::inbox))
        .route("/api/v1/admin/inbox/{id}", patch(cms::inbox_update))
        .layer(tower_http::limit::RequestBodyLimitLayer::new(2_500_000))
        .with_state(pool)
}

pub use cms::bootstrap;
