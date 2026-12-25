use axum::{
    Json,
    extract::{Path, State},
    http::StatusCode,
};
use serde::Serialize;
use sqlx::{FromRow, PgPool};

#[derive(FromRow, Serialize)]
pub struct Sector {
    pub slug: String,
    pub name: String,
    pub summary: String,
    pub problem: String,
    pub technology_focus: String,
    pub planned_offering: String,
    pub development_status: String,
    pub revision_number: i32,
}

const SELECT_PUBLISHED: &str = "SELECT e.slug, r.name, r.summary, r.problem, r.technology_focus, r.planned_offering, r.development_status, r.revision_number FROM sector_entries e JOIN sector_revisions r ON r.id = e.published_revision_id";

pub async fn list(State(pool): State<PgPool>) -> Result<Json<Vec<Sector>>, StatusCode> {
    let sql = format!("{SELECT_PUBLISHED} ORDER BY e.slug");
    let sectors = sqlx::query_as::<_, Sector>(&sql)
        .fetch_all(&pool)
        .await
        .map_err(|error| {
            eprintln!("Unable to list sectors: {error}");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;
    Ok(Json(sectors))
}

pub async fn get(
    Path(slug): Path<String>,
    State(pool): State<PgPool>,
) -> Result<Json<Sector>, StatusCode> {
    let sql = format!("{SELECT_PUBLISHED} WHERE e.slug = $1");
    let sector = sqlx::query_as::<_, Sector>(&sql)
        .bind(slug)
        .fetch_optional(&pool)
        .await
        .map_err(|error| {
            eprintln!("Unable to read sector: {error}");
            StatusCode::INTERNAL_SERVER_ERROR
        })?
        .ok_or(StatusCode::NOT_FOUND)?;
    Ok(Json(sector))
}
