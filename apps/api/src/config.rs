use std::net::{IpAddr, SocketAddr};

pub fn listen_address() -> Result<SocketAddr, Box<dyn std::error::Error>> {
    let port = std::env::var("API_PORT")
        .unwrap_or_else(|_| "4000".to_owned())
        .parse::<u16>()?;
    let host = std::env::var("API_HOST")
        .unwrap_or_else(|_| "127.0.0.1".to_owned())
        .parse::<IpAddr>()?;
    Ok(SocketAddr::from((host, port)))
}

pub fn database_url() -> Result<String, Box<dyn std::error::Error>> {
    Ok(std::env::var("DATABASE_URL")?)
}
