use axum::Json;
use serde::Serialize;

#[derive(Serialize)]
pub struct Health {
    status: &'static str,
    service: &'static str,
}

pub async fn get_health() -> Json<Health> {
    Json(Health {
        status: "ok",
        service: "byteshift-api",
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn health_returns_ok() {
        let Json(response) = get_health().await;
        assert_eq!(response.status, "ok");
        assert_eq!(response.service, "byteshift-api");
    }
}
