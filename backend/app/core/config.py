from pydantic import BaseSettings

class Settings(BaseSettings):
    app_name: str = "FastAPI Backend"
    admin_email: str = "admin@example.com"
    items_per_page: int = 50

    # Culqi secret key (sk_test_... / sk_live_...). Never exposed to the frontend —
    # only used server-side to create charges from tokens the browser already tokenized.
    culqi_secret_key: str = ""

    class Config:
        env_file = ".env"

settings = Settings()