# Portfolio App（投資ポートフォリオ管理アプリケーション）

このプロジェクトは、フロントエンドとバックエンドを分離したフルスタックアプリケーションです。
投資ポートフォリオ（口座、ポジション、約定履歴）を管理できます。

## プロジェクト構造

```
finance-app/
├── finance-backend/     # Spring Boot バックエンドアプリケーション
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/portfolio/
│   │   │   │   ├── PortfolioApplication.java  # エントリーポイント
│   │   │   │   ├── WebConfig.java             # CORS設定
│   │   │   │   ├── entity/                    # エンティティ（Account, Position, Trade）
│   │   │   │   ├── repository/                # リポジトリ
│   │   │   │   └── controller/                # RESTコントローラ
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       ├── schema.sql                 # DBスキーマ
│   │   │       └── data.sql                   # 初期データ
│   │   └── test/
│   ├── build.gradle
│   └── settings.gradle
│
└── finance-front/       # React フロントエンドアプリケーション
    ├── src/
    │   ├── api/                     # APIクライアント
    │   ├── components/layout/       # レイアウトコンポーネント
    │   ├── pages/                   # ページコンポーネント
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## ディレクトリ説明

### finance-backend
Spring Bootで構築されたREST APIバックエンド。
- **エントリーポイント**: `finance-backend/src/main/java/com/example/portfolio/PortfolioApplication.java`
- **ビルドツール**: Gradle
- **Java バージョン**: 17
- **Spring Boot バージョン**: 3.5.7
- **データベース**: PostgreSQL

### finance-front
Reactで構築されたフロントエンドアプリケーション。
- **フレームワーク**: React (Create React App)
- **機能**:
  - ダッシュボード（評価額・含み損益の集計）
  - ポジション一覧（フィルタ・ソート機能付き）
  - 約定履歴
  - 口座管理

## セットアップ

### 前提条件
- Java 17以上
- Node.js と npm
- PostgreSQL

### データベースのセットアップ

```bash
# PostgreSQLでデータベースを作成
createdb portfolio

# または psqlで
psql -U postgres
CREATE DATABASE portfolio;
```

### バックエンドの起動

```bash
cd finance-backend

# アプリケーションを起動
./gradlew bootRun

# または
./gradlew bootRun --args='--spring.profiles.active=dev'
```

バックエンドは `http://localhost:8080` で起動します。

### フロントエンドの起動

```bash
cd finance-front

# 依存関係のインストール（初回のみ）
npm install

# 開発サーバーを起動
npm start
```

フロントエンドは `http://localhost:3000` で起動します。

## API エンドポイント

- `GET /api/accounts` - 口座一覧取得
- `POST /api/accounts` - 口座作成
- `GET /api/accounts/{id}` - 口座詳細取得
- `PUT /api/accounts/{id}` - 口座更新
- `DELETE /api/accounts/{id}` - 口座削除
- `GET /api/positions` - ポジション一覧取得
- `POST /api/positions` - ポジション作成
- `DELETE /api/positions/{id}` - ポジション削除
- `GET /api/trades` - 約定履歴一覧取得
- `POST /api/trades` - 約定登録
- `GET /api/dashboard` - ダッシュボード集計データ取得

## 注意事項

- `bin/`フォルダはIDE（Eclipse/STSなど）が自動生成するため、`.gitignore`で無視されています
- プロジェクトをIDEで開く場合は、各プロジェクトディレクトリを個別にインポートしてください
- バックエンドとフロントエンドは別々に起動する必要があります
- CORS設定は `http://localhost:3000` のみ許可されています

