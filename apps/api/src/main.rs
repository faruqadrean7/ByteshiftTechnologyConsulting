use byteshift_api::{config, http};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let address = config::listen_address()?;
    let database_url = config::database_url()?;
    let pool = sqlx::PgPool::connect(&database_url).await?;
    sqlx::migrate!("./migrations").run(&pool).await?;
    byteshift_api::http::bootstrap(&pool).await?;
    let listener = tokio::net::TcpListener::bind(address).await?;
    println!("ByteShift API listening on http://{address}");
    axum::serve(listener, http::router(pool)).await?;
    Ok(())
}
