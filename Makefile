.PHONY: install db-up db-down dev-web dev-api check-web check-api check

ifneq ($(wildcard /workspace/.cargo/bin/cargo),)
export CARGO_HOME := /workspace/.cargo
export RUSTUP_HOME := /workspace/.rustup
export npm_config_cache := /workspace/.npm-cache
CARGO := /workspace/.cargo/bin/cargo
else
CARGO := cargo
endif

DATABASE_URL ?= postgres://byteshift:byteshift_dev_only@127.0.0.1:5432/byteshift
export DATABASE_URL

install:
	cd apps/web && npm ci
	cd apps/api && $(CARGO) fetch --locked

db-up:
	docker compose up -d --wait db

db-down:
	docker compose down

dev-web:
	cd apps/web && npm run dev

dev-api:
	cd apps/api && $(CARGO) run --locked

check-web:
	cd apps/web && npm run lint && npm run build

check-api:
	cd apps/api && $(CARGO) fmt --check && $(CARGO) test --locked && $(CARGO) check --locked

check: check-web check-api
