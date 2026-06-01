const STAGES = [
  {
    id: "dev-basic",
    title: "開発の超基礎",
    terms: [
      ["リポジトリ", "コードや関連ファイルを、変更履歴ごと管理する保管場所。", "このアプリのコードはGitHubのリポジトリで管理する。", ["Git", "GitHub", "履歴"]],
      ["プロジェクト", "目的を持って作られる一まとまりの成果物や作業範囲。", "語彙マスターはAI開発学習のプロジェクトです。", ["アプリ", "管理"]],
      ["ディレクトリ", "ファイルを分類して入れる場所。フォルダとほぼ同じ意味で使われる。", "画像はassetsディレクトリに置く。", ["フォルダ", "パス"]],
      ["パス", "ファイルやディレクトリの場所を示す文字列。", "index.htmlへのパスをブラウザで開く。", ["相対パス", "絶対パス"]],
      ["ターミナル", "文字でコマンドを入力してPCを操作する画面。", "ターミナルでnpm run devを実行する。", ["CLI", "コマンド"]],
      ["CLI", "Command Line Interfaceの略。文字入力で操作する仕組み。", "GitはCLIから操作できる。", ["ターミナル", "コマンド"]],
      ["コマンド", "PCやツールに実行させる命令文。", "lsはファイル一覧を表示するコマンドです。", ["実行", "ターミナル"]],
      ["エディタ", "コードや文章を編集するためのアプリ。", "VS Codeはよく使われるエディタです。", ["VS Code", "編集"]],
      ["拡張子", "ファイル名の末尾で種類を示す文字。", "JavaScriptファイルの拡張子は.jsです。", ["HTML", "CSS"]],
      ["依存関係", "アプリが動くために必要な外部ライブラリやパッケージ。", "依存関係をnpm installで入れる。", ["npm", "ライブラリ"]]
    ]
  },
  {
    id: "git-github",
    title: "Git / GitHub",
    terms: [
      ["Git", "ファイルの変更履歴を記録し、戻したり共有したりするための道具。", "Gitで昨日の変更に戻せる。", ["履歴", "コミット"]],
      ["GitHub", "Gitのリポジトリをオンラインで保管・共有するサービス。", "GitHubでコードレビューを受ける。", ["リポジトリ", "PR"]],
      ["コミット", "変更内容をひとまとまりの履歴として記録する操作。", "ログイン画面の修正をコミットする。", ["履歴", "差分"]],
      ["プッシュ", "ローカルのコミットをGitHubなどのリモートへ送る操作。", "作業ブランチをGitHubへプッシュする。", ["リモート", "送信"]],
      ["プル", "リモートの最新変更を手元に取り込む操作。", "作業前にmainブランチをプルする。", ["取得", "同期"]],
      ["ブランチ", "本線から分かれて作業するための履歴の枝。", "新機能は専用ブランチで作る。", ["main", "マージ"]],
      ["マージ", "別ブランチの変更を取り込んで合流させる操作。", "レビュー後にmainへマージする。", ["ブランチ", "統合"]],
      ["プルリクエスト", "変更を取り込んでほしいと依頼し、レビューする場所。", "修正が終わったらプルリクエストを出す。", ["レビュー", "PR"]],
      ["Issue", "不具合、要望、作業タスクなどを記録するチケット。", "バグをIssueに残す。", ["タスク", "管理"]],
      ["README", "プロジェクトの説明や使い方を書く代表的な文書。", "READMEに起動方法を書く。", ["説明", "ドキュメント"]]
    ]
  },
  {
    id: "basic-tools",
    title: "基礎ツール / 自動化",
    terms: [
      ["GAS", "Google Apps Scriptの略。GoogleスプレッドシートやGmailなどを自動化できるJavaScript系の実行環境。", "GASでフォーム回答を読み取り、Discordへ通知する。", ["Google", "自動化"]],
      ["スクリプト", "特定の作業を自動で実行するために書く短いプログラム。", "毎朝データを集計するスクリプトを動かす。", ["自動化", "プログラム"]],
      ["JavaScript", "Webページやアプリの動きを作るためによく使われるプログラミング言語。", "JavaScriptでボタンを押したときの処理を書く。", ["Web", "言語"]],
      ["HTML", "Webページの見出し、文章、ボタンなどの構造を作るための言語。", "HTMLで入力フォームを配置する。", ["Web", "構造"]],
      ["CSS", "Webページの色、余白、文字サイズ、配置などの見た目を整える言語。", "CSSでボタンの色やカードの余白を調整する。", ["Web", "デザイン"]],
      ["ブラウザ", "WebサイトやWebアプリを表示して操作するためのアプリ。", "ChromeやSafariなどのブラウザでアプリを開く。", ["Web", "表示"]],
      ["ローカル環境", "自分のPC上でアプリを動かして確認する開発用の場所。", "公開前にローカル環境で動作確認する。", ["開発", "確認"]],
      ["エラー", "プログラムや設定が期待通りに動かなかったときに出る問題や通知。", "ログを見てエラーの原因を探す。", ["不具合", "ログ"]],
      ["デバッグ", "エラーや不具合の原因を見つけて直す作業。", "画面が表示されない原因をデバッグする。", ["修正", "調査"]],
      ["ライブラリ", "よく使う機能をまとめた再利用できる部品。", "グラフ表示にライブラリを使う。", ["部品", "再利用"]]
    ]
  },
  {
    id: "web-basic",
    title: "Webの基礎",
    terms: [
      ["URL", "Web上のページやAPIの場所を示す住所。", "アプリのURLを共有する。", ["Web", "アドレス"]],
      ["ドメイン", "example.comのような、人が覚えやすいインターネット上の名前。", "独自ドメインをCloudflareで管理する。", ["DNS", "URL"]],
      ["DNS", "ドメイン名をサーバーの住所に変換する仕組み。", "DNS設定を変えると表示先が変わる。", ["ドメイン", "IP"]],
      ["HTTP", "ブラウザとサーバーがデータをやり取りするための基本ルール。", "APIはHTTPでリクエストされる。", ["通信", "Web"]],
      ["HTTPS", "HTTPを暗号化して安全に通信する仕組み。", "本番サイトはHTTPSで公開する。", ["SSL", "安全"]],
      ["サーバー", "リクエストを受け、データや画面を返すコンピュータや仕組み。", "APIサーバーがユーザー情報を返す。", ["API", "バックエンド"]],
      ["クライアント", "サーバーにリクエストする側。ブラウザやスマホアプリなど。", "ブラウザはWebアプリのクライアントです。", ["ブラウザ", "フロントエンド"]],
      ["キャッシュ", "次回表示を速くするために一時保存されたデータ。", "古い表示が出るときはキャッシュを疑う。", ["保存", "高速化"]],
      ["フロントエンド", "ユーザーが直接触る画面側の開発領域。", "ボタンや入力フォームはフロントエンドで作る。", ["UI", "ブラウザ"]],
      ["バックエンド", "データ処理、認証、APIなど裏側の開発領域。", "予約データの保存はバックエンドで処理する。", ["API", "DB"]]
    ]
  },
  {
    id: "deploy",
    title: "デプロイ / Cloudflare",
    terms: [
      ["Cloudflare", "DNS、CDN、セキュリティ、ホスティングなどを提供するWeb基盤サービス。", "CloudflareでドメインとWorkersを管理する。", ["DNS", "CDN"]],
      ["Vercel", "フロントエンドアプリを簡単に公開できるホスティングサービス。", "Next.jsアプリをVercelへデプロイする。", ["デプロイ", "ホスティング"]],
      ["デプロイ", "作ったアプリやサイトをユーザーが使える場所へ公開すること。", "修正が終わったら本番へデプロイする。", ["公開", "本番環境"]],
      ["ビルド", "ソースコードを公開・実行しやすい形に変換する処理。", "デプロイ前にビルドが走る。", ["変換", "生成"]],
      ["環境変数", "APIキーなど環境ごとに変える設定値を外から渡す仕組み。", "APIキーは環境変数に入れる。", ["設定", "シークレット"]],
      ["本番環境", "実際のユーザーが使う公開環境。", "本番環境で動作確認する。", ["公開", "運用"]],
      ["ステージング", "本番に出す前に確認するための検証環境。", "ステージングで決済テストをする。", ["検証", "本番前"]],
      ["ログ", "システムの動作やエラーの記録。", "エラー原因をログで確認する。", ["監視", "デバッグ"]],
      ["CDN", "画像やファイルを世界中から速く配信する仕組み。", "CDNでサイト表示を高速化する。", ["配信", "高速化"]],
      ["Workers", "Cloudflare上でサーバー処理を動かせる仕組み。", "Workersで軽いAPIを作る。", ["Cloudflare", "API"]]
    ]
  },
  {
    id: "api-ai",
    title: "API / AI開発",
    terms: [
      ["API", "別のソフトウェア機能を呼び出すための窓口や約束事。", "OpenAI APIで文章生成を行う。", ["リクエスト", "レスポンス"]],
      ["SDK", "APIを使いやすくするための開発キット。", "JavaScript SDKでAPIを呼び出す。", ["ライブラリ", "API"]],
      ["エンドポイント", "APIにアクセスする具体的なURL。", "ユーザー作成のエンドポイントを呼ぶ。", ["URL", "API"]],
      ["リクエスト", "クライアントからサーバーへ送る要求。", "検索条件をリクエストに含める。", ["HTTP", "送信"]],
      ["レスポンス", "サーバーからクライアントへ返る結果。", "APIのレスポンスから回答を表示する。", ["結果", "受信"]],
      ["JSON", "データをやり取りするためによく使われるテキスト形式。", "APIの結果はJSONで返ってくる。", ["データ", "形式"]],
      ["トークン", "AIモデルが処理する文字列の単位。課金や上限の基準にもなる。", "長い文章はトークン数が増える。", ["モデル", "料金"]],
      ["モデル", "入力をもとに予測や生成を行うAIの本体。", "用途に合わせてモデルを選ぶ。", ["AI", "推論"]],
      ["プロンプト", "AIに何をしてほしいか伝える入力文。", "良いプロンプトは出力品質を左右する。", ["指示", "入力"]],
      ["RAG", "外部資料を検索して、その内容を使ってAIに回答させる構成。", "社内マニュアル回答にRAGを使う。", ["検索", "生成"]]
    ]
  },
  {
    id: "db-security",
    title: "DB / セキュリティ",
    terms: [
      ["データベース", "アプリで使うデータを整理して保存する仕組み。", "ユーザー情報をデータベースに保存する。", ["DB", "保存"]],
      ["テーブル", "データベース内で同じ種類のデータを表形式で持つ場所。", "customersテーブルに顧客情報を入れる。", ["行", "列"]],
      ["カラム", "テーブルの列。名前、メール、作成日時などの項目。", "emailカラムにメールアドレスを保存する。", ["列", "項目"]],
      ["レコード", "テーブルの1行分のデータ。", "1人の顧客が1レコードになる。", ["行", "データ"]],
      ["SQL", "データベースを操作するための言語。", "SQLで売上データを集計する。", ["DB", "検索"]],
      ["Supabase", "PostgreSQL、認証、ストレージなどをまとめて使える開発基盤。", "Supabaseでログイン機能を作る。", ["DB", "認証"]],
      ["認証", "ユーザーが本人かどうか確認すること。", "ログインは認証の処理です。", ["ログイン", "本人確認"]],
      ["認可", "そのユーザーが操作してよいか判断すること。", "管理者だけ削除できるよう認可を設定する。", ["権限", "許可"]],
      ["APIキー", "APIを使う権限を示す秘密の鍵。", "APIキーは公開リポジトリに置かない。", ["シークレット", "認証"]],
      ["CORS", "別ドメインからのWebアクセスを許可するか決めるブラウザの仕組み。", "CORSエラーでAPIを呼べない。", ["ブラウザ", "セキュリティ"]]
    ]
  },
  {
    id: "planning-design",
    title: "企画 / 設計",
    terms: [
      ["MVP", "Minimum Viable Productの略。検証に必要な最小限の機能だけを持つ製品やアプリ。", "まずMVPとして用語テストと進捗表示だけを作る。", ["企画", "検証"]],
      ["モック", "完成前に見た目や動きを確認するための仮の画面や試作品。", "本実装前にモックで操作感を確認する。", ["試作", "UI"]],
      ["プロトタイプ", "アイデアや機能が成立するか試すための試作品。", "AI採点機能のプロトタイプを作る。", ["試作", "検証"]],
      ["ワイヤーフレーム", "画面の要素配置を線や枠だけで表した設計図。", "ログイン画面のワイヤーフレームを先に作る。", ["UI", "設計"]],
      ["UI", "User Interfaceの略。ユーザーが見たり触ったりする画面や操作部分。", "ボタンの配置や入力欄はUIに含まれる。", ["画面", "操作"]],
      ["UX", "User Experienceの略。ユーザーが使ったときに感じる分かりやすさや快適さ。", "迷わず学習を始められるUXにする。", ["体験", "設計"]],
      ["要件定義", "何を作るか、どんな条件を満たすべきかを整理する作業。", "ステージ制や合格条件を要件定義に書く。", ["仕様", "設計"]],
      ["仕様", "アプリがどう動くべきかを具体的に決めたルール。", "確認テストは10問全問正解で合格という仕様にする。", ["ルール", "設計"]],
      ["ユーザーストーリー", "誰が何のために何をしたいかを短く表した要望。", "学習者として、苦手用語だけ復習したい、というユーザーストーリーを書く。", ["要件", "利用者"]],
      ["スコープ", "今回作る範囲と作らない範囲の境界。", "今回はAI採点をスコープ外にする。", ["範囲", "計画"]]
    ]
  },
  {
    id: "ai-tools",
    title: "AIツール",
    terms: [
      ["ChatGPT", "OpenAIが提供する対話型AIサービス。文章作成、相談、コード生成などに使える。", "ChatGPTに用語カードの説明文を作ってもらう。", ["OpenAI", "AI"]],
      ["Claude", "Anthropicが提供する対話型AIサービス。長い文章の整理やコード相談などに使える。", "Claudeに仕様書を読み込ませて改善点を聞く。", ["Anthropic", "AI"]],
      ["Gemini", "Googleが提供するAIサービス。文章、画像、Google系サービスとの連携で使われる。", "GeminiでGoogleスプレッドシート連携の案を考える。", ["Google", "AI"]],
      ["OpenAI", "ChatGPTやAPIを提供するAI企業・サービス群。", "OpenAI APIを使って説明文を生成する。", ["ChatGPT", "API"]],
      ["Anthropic", "Claudeを提供するAI企業。", "AnthropicのClaudeで長文レビューを行う。", ["Claude", "AI"]],
      ["Google AI Studio", "GoogleのGemini APIを試したり、プロンプトを検証したりできる開発環境。", "Google AI StudioでGeminiの応答を試す。", ["Gemini", "API"]],
      ["Artifact", "Claudeなどで生成したコードや文書を別枠で表示・編集できる成果物表示機能。", "Artifactで生成された画面案を確認する。", ["Claude", "生成物"]],
      ["Canvas", "ChatGPTで文章やコードを横に開いて編集しながら作業するための機能。", "Canvasでアプリのコードを修正する。", ["ChatGPT", "編集"]],
      ["コンテキスト", "AIが回答を作るために参照している会話履歴や入力情報。", "前提情報をコンテキストに入れてから質問する。", ["文脈", "AI"]],
      ["ハルシネーション", "AIが事実ではない内容をもっともらしく答えてしまう現象。", "重要な仕様はハルシネーションを疑って確認する。", ["AI", "注意"]]
    ]
  },
  {
    id: "ai-implementation",
    title: "AI実装 / 運用",
    terms: [
      ["エージェント", "目標に向かって、AIが手順を考えながらツール操作や作業を進める仕組み。", "エージェントにテスト修正と確認を任せる。", ["AI", "自動化"]],
      ["ツール呼び出し", "AIが外部の関数やAPIを使って情報取得や操作を行う仕組み。", "天気APIをツール呼び出しで実行する。", ["API", "AI"]],
      ["関数呼び出し", "プログラム内の特定処理を名前で実行すること。AIのツール利用でも使われる考え方。", "sendMessage関数を呼び出して通知する。", ["関数", "実行"]],
      ["ワークフロー", "複数の作業を決まった順番で進める流れ。", "フォーム送信から顧客登録までのワークフローを作る。", ["手順", "自動化"]],
      ["Webhook", "何かが起きたときに、別のサービスへ自動で通知する仕組み。", "フォーム送信時にWebhookで処理を開始する。", ["通知", "連携"]],
      ["認証トークン", "ログイン済みやAPI利用権限を示す一時的な鍵。", "認証トークンを使ってAPIにアクセスする。", ["認証", "API"]],
      ["レート制限", "短時間にAPIを使える回数を制限する仕組み。", "レート制限に当たらないよう呼び出し回数を減らす。", ["API", "制限"]],
      ["ストリーミング", "AIの回答やデータを完成後にまとめて返すのではなく、少しずつ返す方式。", "ストリーミングで回答をリアルタイム表示する。", ["AI", "表示"]],
      ["ベクトル検索", "文章の意味の近さを数値化して、似た情報を探す検索方法。", "社内資料をベクトル検索して関連文書を見つける。", ["RAG", "検索"]],
      ["埋め込み", "文章や画像をAIが比較しやすい数値の並びに変換したもの。", "FAQを埋め込みに変換して検索できるようにする。", ["ベクトル", "AI"]]
    ]
  }
];

const TERMS = STAGES.flatMap((stage, stageIndex) =>
  stage.terms.map(([term, definition, example, tags], index) => {
    const beginner = (globalThis.BEGINNER_CONTENT || {})[term] || [];
    return {
      id: `${stage.id}-${index}`,
      stageId: stage.id,
      stageTitle: stage.title,
      stageIndex: stageIndex + 1,
      term,
      reading: buildReading(term),
      definition: beginner[0] || definition,
      example: beginner[1] || example,
      analogy: beginner[2] || buildAnalogy(term, stage.id),
      visual: buildVisual(term, stage.id),
      tags
    };
  })
);

function buildAnalogy(term, stageId) {
  const analogies = {
    "リポジトリ": "文化祭のクラス企画で使う資料、写真、台本、修正履歴をまとめた共有フォルダのようなもの。",
    "プロジェクト": "学校祭で「カフェを出す」と決めたときの、準備物・担当・締切を含む活動全体のようなもの。",
    "ディレクトリ": "机の引き出しや教科別ファイルのように、関係あるものをまとめて入れる場所。",
    "パス": "校舎内で『2階の職員室の右奥の棚』と場所を指定する案内文のようなもの。",
    "ターミナル": "店員に口頭でお願いする代わりに、短い命令文を打ってPCに作業を頼む窓口。",
    "CLI": "画面のボタンではなく、駅の券売機に番号や行き先を打ち込んで操作する方式に近い。",
    "コマンド": "先生からの『プリントを配って』のように、相手に具体的な作業をさせる短い指示。",
    "エディタ": "作文用紙やノートを編集する場所のコード版。文字を書き直したり整理したりする道具。",
    "拡張子": "制服の名札や教科書のラベルのように、そのファイルが何者かを末尾で示す印。",
    "依存関係": "料理を作るときに必要な材料や調理器具のように、アプリが動くために先に必要な部品。",
    "GAS": "Googleの教室に置いてある自動作業係。スプレッドシートやGmailの作業を代わりに進めてくれる。",
    "スクリプト": "毎朝の掃除当番表のように、決まった作業を順番通りに実行する手順書。",
    "JavaScript": "Webページに動きをつけるための指示言語。ボタンを押したら何をするかを書く台本。",
    "HTML": "Webページの骨組み。見出し、文章、入力欄をどこに置くか決める設計図。",
    "CSS": "Webページの服や内装。色、余白、文字サイズなど見た目を整えるルール。",
    "ブラウザ": "インターネット上のページを見るための窓。ChromeやSafariがこれに当たる。",
    "ローカル環境": "本番の掲示板に貼る前に、自分の机の上で試す練習場所。",
    "エラー": "作業中に出る赤ペンの指摘や警告。どこかが期待通りに動いていない合図。",
    "デバッグ": "計算ミスを見直すように、どこで間違えたかを順番に探して直す作業。",
    "ライブラリ": "必要な道具がまとまった工具箱。自分で全部作らず、既にある便利部品を使う。",
    "Git": "ノートの変更履歴を全部残して、前の状態に戻せるタイムマシン付きノート。",
    "GitHub": "その履歴つきノートをクラス全員で共有できるオンライン保管庫。",
    "コミット": "ノートを一区切りで写真に撮って『ここまで完了』と記録すること。",
    "プッシュ": "自分のノートに書いた変更を、クラスの共有フォルダへアップロードすること。",
    "プル": "クラスの共有フォルダにある最新ノートを、自分の手元に取り込むこと。",
    "ブランチ": "本番のポスターとは別に、試作用コピーでデザインを試すための枝分かれ。",
    "マージ": "試作用コピーでうまくいった修正を、本番ポスターへ反映すること。",
    "プルリクエスト": "自分の修正を本番に入れてよいか、先生や友達に確認してもらう提出箱。",
    "Issue": "やること、困りごと、直したいことを書いておく付箋やTODOカード。",
    "README": "初めて来た人向けの説明書。何の企画で、どう使うかを書いた案内紙。",
    "URL": "Webページの住所。友達に店の場所を送る地図リンクのようなもの。",
    "ドメイン": "長い住所を覚えやすくする店名や看板名のようなもの。",
    "DNS": "店名を実際の住所に変換してくれる電話帳や案内係のような仕組み。",
    "HTTP": "ブラウザとサーバーが『これください』『はいどうぞ』をやり取りする共通ルール。",
    "HTTPS": "手紙を封筒に入れて中身を見られにくくする、安全版の通信ルール。",
    "サーバー": "注文を受けて料理や資料を返す受付カウンターのような役割。",
    "クライアント": "受付カウンターに注文を出すお客さん側。ブラウザやスマホアプリがこれに当たる。",
    "キャッシュ": "毎回取りに行かなくて済むよう、よく使うプリントを手元に置いておくこと。",
    "フロントエンド": "お店でお客さんが見るメニュー表、ボタン、注文画面のような表側。",
    "バックエンド": "厨房や在庫管理のように、お客さんからは見えない裏側の処理。",
    "Cloudflare": "Webサイトの住所案内、配達の高速化、警備をまとめて担当する交通整理役。",
    "Vercel": "作ったWebアプリをすぐ公開できる展示会場のようなサービス。",
    "デプロイ": "作ったポスターを下書き状態から掲示板に貼り出して、みんなが見られる状態にすること。",
    "ビルド": "材料や設計図を、実際に配れる完成品へ組み立てる作業。",
    "環境変数": "本番用、練習用で変える秘密の設定メモ。外から差し替える設定値。",
    "本番環境": "実際のお客さんや利用者が触る本番の売り場。",
    "ステージング": "本番に出す前に、スタッフだけで確認するリハーサル会場。",
    "ログ": "誰がいつ何をしたか、どこで失敗したかを残す日誌。",
    "CDN": "遠い本店から毎回送る代わりに、近くの支店から素早く配る仕組み。",
    "Workers": "Cloudflare上で動く小さな作業係。ちょっとした処理を近くで実行してくれる。",
    "API": "別のサービスに『この機能を使わせて』と頼むための受付窓口。",
    "SDK": "難しい窓口を使いやすくするための工具箱や説明書セット。",
    "エンドポイント": "APIの中でも、特定の用件を受け付ける窓口番号。",
    "リクエスト": "受付に出す注文票。何をしてほしいかを相手に送ること。",
    "レスポンス": "注文に対して返ってくる料理や返事。サーバーからの結果。",
    "JSON": "誰が見ても機械が読みやすい、項目名つきの記入用紙。",
    "トークン": "AIが文章を読むときの細かい単位。文章を小さなブロックに分けたもの。",
    "モデル": "たくさん学習して、入力から答えを作るAIの頭脳部分。",
    "プロンプト": "AIに渡す指示文。先生への質問文や作業依頼文に近い。",
    "RAG": "AIが自分の記憶だけで答えず、資料室から必要な資料を探して答える方法。",
    "データベース": "情報をきれいに整理して保存する台帳や名簿棚。",
    "テーブル": "名簿の1枚の表。生徒一覧、商品一覧のような同じ種類のデータ置き場。",
    "カラム": "表の縦の項目。名前、住所、点数などの見出し。",
    "レコード": "表の横1行。1人分、1商品分などのまとまったデータ。",
    "SQL": "データベースに『この条件で探して』と頼むための専用言語。",
    "Supabase": "ログイン、データ保存、ファイル置き場をまとめて用意してくれる開発セット。",
    "認証": "本人かどうかを確認する受付。学生証を見せるようなもの。",
    "認可": "本人確認後に、どの部屋へ入ってよいか決める許可証チェック。",
    "APIキー": "サービスを使うための秘密の合鍵。人に見せると勝手に使われる危険がある。",
    "CORS": "別の学校や建物から来た依頼を受け入れてよいか決める門番ルール。"
    ,"MVP": "文化祭で最初から豪華な店を作らず、まず飲み物だけ売って反応を見る小さな出店。",
    "モック": "本物の料理を作る前に、紙や写真でメニューの見た目を確認する模型。",
    "プロトタイプ": "完成品ではないけれど、動くかどうかを試すための試作品。",
    "ワイヤーフレーム": "家を建てる前の間取り図のように、画面の配置だけを決めた下書き。",
    "UI": "自動販売機のボタンや画面のように、人が直接触る部分。",
    "UX": "自動販売機で迷わず買える、すぐ出てくる、といった使ったときの体験全体。",
    "要件定義": "旅行前に、行き先、予算、日程、やりたいことを決める打ち合わせ。",
    "仕様": "ゲームのルールブックのように、どう動くべきかを書いた決まり。",
    "ユーザーストーリー": "『生徒として、通学中に英単語を復習したい』のような利用者目線の願い。",
    "スコープ": "今回はポスターだけ作り、動画は作らない、という作業範囲の線引き。",
    "ChatGPT": "何でも相談できる家庭教師のような対話型AI。質問や作業依頼に答えてくれる。",
    "Claude": "長い文章を読み込んで整理してくれる読解が得意な相談相手。",
    "Gemini": "Googleの道具と相性がよいAIアシスタント。調べ物や資料作成を手伝う。",
    "OpenAI": "ChatGPTやAI APIを作っている会社・サービス群。",
    "Anthropic": "Claudeを作っている会社。安全に配慮したAIを提供している。",
    "Google AI Studio": "Geminiを試すための実験室。プロンプトやAPIの動きを確認できる。",
    "Artifact": "AIが作った作文やコードを机の上に広げて、見ながら直せる成果物スペース。",
    "Canvas": "AIとの会話とは別に、文章やコードを横で編集する作業用ノート。",
    "コンテキスト": "会話の前提や資料の束。先生に相談する前に渡す背景情報。",
    "ハルシネーション": "知らないのに知っているふりをして、もっともらしい間違いを言うこと。",
    "エージェント": "目的を聞いて、必要な手順を考えながら動く作業担当者。",
    "ツール呼び出し": "AIが電卓や検索係など外部の道具を呼んで使うこと。",
    "関数呼び出し": "レシピ名を指定して、その手順を実行してもらうこと。",
    "ワークフロー": "受付、確認、登録、通知のように順番に進む作業の流れ。",
    "Webhook": "ドアベルのように、出来事が起きた瞬間に別の場所へ知らせる仕組み。",
    "認証トークン": "一定時間だけ使える入館証。本人確認済みであることを示す。",
    "レート制限": "人気店で1人何回まで注文できるか決めるような利用回数の制限。",
    "ストリーミング": "料理が全部そろってから出すのではなく、できたものから順番に出す方式。",
    "ベクトル検索": "言葉の意味の近さで本を探す図書館検索。",
    "埋め込み": "文章の意味をAIが比べやすい座標や番号に変換したもの。"
  };
  return analogies[term] || `${stageTitle(stageId)}の中で使う考え方を、学校生活の道具や係の役割に置き換えたもの。`;
}

function buildReading(term) {
  const readings = {
    "Git": "ギット",
    "GitHub": "ギットハブ",
    "Issue": "イシュー",
    "README": "リードミー",
    "GAS": "ガス",
    "CLI": "シーエルアイ",
    "JavaScript": "ジャバスクリプト",
    "HTML": "エイチティーエムエル",
    "CSS": "シーエスエス",
    "URL": "ユーアールエル",
    "DNS": "ディーエヌエス",
    "HTTP": "エイチティーティーピー",
    "HTTPS": "エイチティーティーピーエス",
    "Cloudflare": "クラウドフレア",
    "Vercel": "バーセル",
    "CDN": "シーディーエヌ",
    "Workers": "ワーカーズ",
    "API": "エーピーアイ",
    "SDK": "エスディーケー",
    "JSON": "ジェイソン",
    "RAG": "ラグ",
    "SQL": "エスキューエル",
    "Supabase": "スーパーベース",
    "CORS": "コルス",
    "MVP": "エムブイピー",
    "UI": "ユーアイ",
    "UX": "ユーエックス",
    "ChatGPT": "チャットジーピーティー",
    "Claude": "クロード",
    "Gemini": "ジェミニ",
    "OpenAI": "オープンエーアイ",
    "Anthropic": "アンソロピック",
    "Google AI Studio": "グーグル エーアイ スタジオ",
    "Artifact": "アーティファクト",
    "Canvas": "キャンバス",
    "Webhook": "ウェブフック"
  };
  return readings[term] || "";
}

function displayTerm(term) {
  return term.reading ? `${term.term}（${term.reading}）` : term.term;
}

function buildVisual(term, stageId) {
  const typeByTerm = {
    "リポジトリ": "shared-folder",
    "プロジェクト": "festival",
    "ディレクトリ": "drawer",
    "パス": "map",
    "ターミナル": "counter",
    "CLI": "terminal",
    "コマンド": "instruction",
    "エディタ": "notebook",
    "拡張子": "label",
    "依存関係": "ingredients",
    "GAS": "helper",
    "スクリプト": "instruction",
    "JavaScript": "script",
    "HTML": "blueprint",
    "CSS": "paint",
    "ブラウザ": "browser",
    "ローカル環境": "desk",
    "エラー": "warning",
    "デバッグ": "magnifier",
    "ライブラリ": "toolbox",
    "Git": "history",
    "GitHub": "shared-folder",
    "コミット": "camera",
    "プッシュ": "upload",
    "プル": "download",
    "ブランチ": "branch",
    "マージ": "merge",
    "プルリクエスト": "review",
    "Issue": "sticky",
    "README": "guide",
    "URL": "map",
    "ドメイン": "sign",
    "DNS": "directory",
    "HTTP": "conversation",
    "HTTPS": "lock",
    "サーバー": "counter",
    "クライアント": "person",
    "キャッシュ": "shelf",
    "フロントエンド": "storefront",
    "バックエンド": "kitchen",
    "Cloudflare": "traffic",
    "Vercel": "stage",
    "デプロイ": "poster",
    "ビルド": "assemble",
    "環境変数": "secret-note",
    "本番環境": "storefront",
    "ステージング": "rehearsal",
    "ログ": "diary",
    "CDN": "branches",
    "Workers": "helper",
    "API": "window",
    "SDK": "toolbox",
    "エンドポイント": "window",
    "リクエスト": "order",
    "レスポンス": "delivery",
    "JSON": "form",
    "トークン": "blocks",
    "モデル": "brain",
    "プロンプト": "instruction",
    "RAG": "library",
    "データベース": "cabinet",
    "テーブル": "table",
    "カラム": "column",
    "レコード": "row",
    "SQL": "question",
    "Supabase": "toolbox",
    "認証": "id-card",
    "認可": "ticket",
    "APIキー": "key",
    "CORS": "gate"
    ,"MVP": "poster",
    "モック": "blueprint",
    "プロトタイプ": "assemble",
    "ワイヤーフレーム": "blueprint",
    "UI": "storefront",
    "UX": "person",
    "要件定義": "guide",
    "仕様": "guide",
    "ユーザーストーリー": "sticky",
    "スコープ": "ticket",
    "ChatGPT": "brain",
    "Claude": "library",
    "Gemini": "helper",
    "OpenAI": "brain",
    "Anthropic": "library",
    "Google AI Studio": "stage",
    "Artifact": "notebook",
    "Canvas": "notebook",
    "コンテキスト": "shared-folder",
    "ハルシネーション": "warning",
    "エージェント": "helper",
    "ツール呼び出し": "toolbox",
    "関数呼び出し": "instruction",
    "ワークフロー": "script",
    "Webhook": "delivery",
    "認証トークン": "ticket",
    "レート制限": "gate",
    "ストリーミング": "conversation",
    "ベクトル検索": "library",
    "埋め込み": "blocks"
  };
  return typeByTerm[term] || (stageId === "db-security" ? "cabinet" : "toolbox");
}

function stageTitle(stageId) {
  return STAGES.find((stage) => stage.id === stageId)?.title || "開発";
}

function visualSvg(type) {
  const palette = {
    green: "#1f8a5b",
    blue: "#2667a8",
    amber: "#b06c18",
    ink: "#1e2428",
    soft: "#eef3ee",
    paper: "#ffffff",
    line: "#dce3df"
  };
  const label = {
    "shared-folder": "共有フォルダ",
    festival: "企画全体",
    drawer: "引き出し",
    map: "場所案内",
    counter: "受付",
    terminal: "文字操作",
    instruction: "指示",
    notebook: "ノート",
    label: "ラベル",
    ingredients: "材料",
    history: "履歴",
    camera: "記録",
    upload: "送る",
    download: "受け取る",
    branch: "分岐",
    merge: "合流",
    review: "確認依頼",
    sticky: "付箋",
    guide: "説明書",
    sign: "看板",
    directory: "案内係",
    conversation: "やり取り",
    lock: "鍵付き通信",
    person: "利用者",
    shelf: "手元保存",
    storefront: "表側",
    kitchen: "裏側",
    traffic: "交通整理",
    stage: "公開場所",
    poster: "掲示",
    assemble: "組み立て",
    "secret-note": "秘密メモ",
    rehearsal: "リハーサル",
    diary: "日誌",
    branches: "近くの支店",
    helper: "作業係",
    script: "台本",
    blueprint: "設計図",
    paint: "見た目",
    browser: "見る窓",
    desk: "練習場所",
    warning: "警告",
    magnifier: "原因探し",
    window: "窓口",
    toolbox: "工具箱",
    order: "注文票",
    delivery: "返事",
    form: "記入用紙",
    blocks: "小ブロック",
    brain: "頭脳",
    library: "資料室",
    cabinet: "台帳棚",
    table: "表",
    column: "列",
    row: "行",
    question: "質問文",
    "id-card": "学生証",
    ticket: "許可証",
    key: "合鍵",
    gate: "門番"
  }[type] || "図解";

  const icon = {
    "shared-folder": `<path d="M28 80h144v78H28z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M28 62h54l14 18h76v20H28z" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><circle cx="76" cy="123" r="13" fill="${palette.blue}"/><circle cx="124" cy="123" r="13" fill="${palette.amber}"/>`,
    festival: `<rect x="34" y="62" width="132" height="86" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M48 62V42h104v20" fill="none" stroke="${palette.amber}" stroke-width="5"/><circle cx="66" cy="106" r="11" fill="${palette.blue}"/><rect x="92" y="95" width="44" height="22" fill="#dff2e8"/>`,
    drawer: `<rect x="34" y="52" width="132" height="104" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M34 86h132M34 120h132" stroke="${palette.line}" stroke-width="5"/><circle cx="100" cy="69" r="5" fill="${palette.amber}"/><circle cx="100" cy="103" r="5" fill="${palette.amber}"/><circle cx="100" cy="137" r="5" fill="${palette.amber}"/>`,
    map: `<path d="M32 56l42-16 52 16 42-16v104l-42 16-52-16-42 16z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M74 40v104M126 56v104M52 118c30-46 62-48 96-22" fill="none" stroke="${palette.blue}" stroke-width="6"/><circle cx="148" cy="96" r="8" fill="${palette.amber}"/>`,
    counter: `<rect x="32" y="88" width="136" height="60" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="74" cy="64" r="18" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><path d="M104 70h42M104 88h30" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    terminal: `<rect x="30" y="52" width="140" height="100" rx="8" fill="${palette.ink}"/><path d="M54 84l22 18-22 18M88 122h44" fill="none" stroke="#dff2e8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    instruction: `<rect x="46" y="42" width="108" height="122" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M68 78h64M68 106h64M68 134h44" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/>`,
    notebook: `<rect x="48" y="38" width="104" height="126" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M70 70h60M70 96h60M70 122h42" stroke="${palette.line}" stroke-width="5"/><path d="M132 42v118" stroke="${palette.amber}" stroke-width="5"/>`,
    label: `<path d="M42 66h86l30 30-30 30H42z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="124" cy="96" r="7" fill="${palette.amber}"/><path d="M60 96h44" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    ingredients: `<rect x="36" y="74" width="44" height="72" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="90" y="58" width="44" height="88" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/><rect x="144" y="88" width="28" height="58" fill="${palette.paper}" stroke="${palette.amber}" stroke-width="5"/>`,
    history: `<path d="M58 70a54 54 0 1 1-10 62" fill="none" stroke="${palette.green}" stroke-width="8" stroke-linecap="round"/><path d="M56 42v34H24" fill="none" stroke="${palette.green}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 70v38l28 18" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    camera: `<rect x="38" y="70" width="124" height="78" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M70 70l10-18h40l10 18" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="100" cy="109" r="22" fill="#dff2e8" stroke="${palette.blue}" stroke-width="5"/>`,
    upload: `<path d="M100 152V54M66 88l34-34 34 34" fill="none" stroke="${palette.green}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="48" y="130" width="104" height="24" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/>`,
    download: `<path d="M100 48v98M66 112l34 34 34-34" fill="none" stroke="${palette.green}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="48" y="130" width="104" height="24" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/>`,
    branch: `<path d="M70 150V52M70 96c42 0 62-18 62-44M70 108c42 0 62 16 62 42" fill="none" stroke="${palette.green}" stroke-width="8" stroke-linecap="round"/><circle cx="70" cy="52" r="9" fill="${palette.blue}"/><circle cx="132" cy="52" r="9" fill="${palette.amber}"/><circle cx="132" cy="150" r="9" fill="${palette.amber}"/>`,
    merge: `<path d="M58 52c0 44 22 54 42 70 20-16 42-26 42-70M100 122v32" fill="none" stroke="${palette.green}" stroke-width="8" stroke-linecap="round"/><circle cx="58" cy="52" r="10" fill="${palette.blue}"/><circle cx="142" cy="52" r="10" fill="${palette.amber}"/><circle cx="100" cy="154" r="10" fill="${palette.green}"/>`,
    review: `<rect x="38" y="48" width="124" height="104" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M62 82h58M62 108h42" stroke="${palette.line}" stroke-width="6"/><path d="M118 124l12 12 28-32" fill="none" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    sticky: `<rect x="48" y="48" width="104" height="104" rx="4" fill="#fff7e8" stroke="${palette.amber}" stroke-width="5"/><path d="M126 152v-26h26" fill="none" stroke="${palette.amber}" stroke-width="5"/><path d="M68 80h64M68 106h50" stroke="${palette.ink}" stroke-width="5"/>`,
    guide: `<path d="M52 42h86a14 14 0 0 1 14 14v104H62a20 20 0 0 1-20-20V52a10 10 0 0 1 10-10z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M72 78h54M72 104h54M72 130h34" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/>`,
    sign: `<rect x="48" y="48" width="104" height="54" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M100 102v56" stroke="${palette.green}" stroke-width="7"/><path d="M72 76h56" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    directory: `<circle cx="100" cy="62" r="22" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><rect x="52" y="100" width="96" height="52" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M72 126h56" stroke="${palette.blue}" stroke-width="6"/>`,
    conversation: `<rect x="32" y="58" width="64" height="46" rx="10" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="104" y="96" width="64" height="46" rx="10" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/><path d="M78 104l-14 18M122 96l14-18" stroke="${palette.line}" stroke-width="5"/>`,
    lock: `<rect x="54" y="82" width="92" height="70" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M74 82V64a26 26 0 0 1 52 0v18" fill="none" stroke="${palette.blue}" stroke-width="8"/><circle cx="100" cy="116" r="8" fill="${palette.amber}"/>`,
    person: `<circle cx="100" cy="62" r="24" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><path d="M54 150c8-34 84-34 92 0" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M130 84h42" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    shelf: `<rect x="40" y="50" width="120" height="104" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M40 84h120M40 118h120" stroke="${palette.line}" stroke-width="5"/><rect x="58" y="62" width="24" height="20" fill="${palette.amber}"/><rect x="96" y="96" width="34" height="20" fill="${palette.blue}"/>`,
    storefront: `<path d="M36 80h128l-12-34H48z" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><rect x="48" y="80" width="104" height="72" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="66" y="104" width="30" height="48" fill="#eaf3ff"/><rect x="108" y="104" width="28" height="24" fill="#fff7e8"/>`,
    kitchen: `<rect x="40" y="56" width="120" height="92" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="78" cy="104" r="16" fill="#fff7e8" stroke="${palette.amber}" stroke-width="5"/><path d="M112 78v52M130 78v52" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    traffic: `<circle cx="100" cy="100" r="58" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M100 44v112M44 100h112" stroke="${palette.line}" stroke-width="5"/><path d="M68 78h42M98 122h36" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    stage: `<rect x="44" y="112" width="112" height="34" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M60 112l40-58 40 58" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><circle cx="100" cy="86" r="12" fill="${palette.amber}"/>`,
    poster: `<rect x="54" y="42" width="92" height="118" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M74 78h52M74 106h52M74 134h32" stroke="${palette.blue}" stroke-width="6"/><circle cx="70" cy="54" r="6" fill="${palette.amber}"/>`,
    assemble: `<path d="M60 70h34v34H60zM106 70h34v34h-34zM83 116h34v34H83z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M94 87h12M100 104v12" stroke="${palette.blue}" stroke-width="5"/>`,
    "secret-note": `<rect x="48" y="56" width="104" height="88" rx="8" fill="#fff7e8" stroke="${palette.amber}" stroke-width="5"/><path d="M72 90h56M72 116h40" stroke="${palette.ink}" stroke-width="5"/><path d="M132 58l22-18" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/>`,
    rehearsal: `<rect x="42" y="78" width="116" height="64" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M64 78V58h72v20M72 112h56" stroke="${palette.blue}" stroke-width="6"/><circle cx="70" cy="142" r="7" fill="${palette.amber}"/><circle cx="130" cy="142" r="7" fill="${palette.amber}"/>`,
    diary: `<rect x="50" y="44" width="100" height="112" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M72 76h56M72 102h56M72 128h38" stroke="${palette.line}" stroke-width="5"/><path d="M126 134l28-28" stroke="${palette.amber}" stroke-width="7" stroke-linecap="round"/>`,
    branches: `<rect x="70" y="40" width="60" height="36" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="34" y="124" width="48" height="34" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/><rect x="118" y="124" width="48" height="34" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/><path d="M100 76v28M100 104H58v20M100 104h42v20" stroke="${palette.green}" stroke-width="6"/>`,
    helper: `<circle cx="78" cy="72" r="20" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><path d="M48 150c5-32 55-32 60 0M118 64h34M118 90h44M118 116h26" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    script: `<rect x="50" y="44" width="100" height="112" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M72 76h56M72 104h44M72 132h60" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/><path d="M58 76l6 6 10-14M58 104l6 6 10-14M58 132l6 6 10-14" fill="none" stroke="${palette.amber}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    blueprint: `<rect x="42" y="50" width="116" height="100" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M62 78h76M62 104h38M62 130h58" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/><rect x="110" y="92" width="28" height="38" fill="#dff2e8" stroke="${palette.green}" stroke-width="4"/>`,
    paint: `<path d="M56 62h70a26 26 0 0 1 0 52H96l-16 28H54l18-32a28 28 0 0 1-16-48z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="80" cy="86" r="7" fill="${palette.blue}"/><circle cx="106" cy="82" r="7" fill="${palette.amber}"/><circle cx="126" cy="100" r="7" fill="${palette.green}"/>`,
    browser: `<rect x="36" y="52" width="128" height="96" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M36 78h128" stroke="${palette.line}" stroke-width="5"/><circle cx="56" cy="65" r="5" fill="${palette.amber}"/><circle cx="74" cy="65" r="5" fill="${palette.blue}"/><path d="M64 108h72M64 130h46" stroke="${palette.blue}" stroke-width="6" stroke-linecap="round"/>`,
    desk: `<rect x="38" y="92" width="124" height="50" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M58 142v26M142 142v26" stroke="${palette.green}" stroke-width="7" stroke-linecap="round"/><rect x="70" y="56" width="60" height="36" fill="#eaf3ff" stroke="${palette.blue}" stroke-width="5"/>`,
    warning: `<path d="M100 42l68 118H32z" fill="#fff7e8" stroke="${palette.amber}" stroke-width="6" stroke-linejoin="round"/><path d="M100 82v36" stroke="${palette.ink}" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="138" r="6" fill="${palette.ink}"/>`,
    magnifier: `<circle cx="86" cy="86" r="38" fill="${palette.paper}" stroke="${palette.green}" stroke-width="6"/><path d="M114 114l42 42" stroke="${palette.blue}" stroke-width="9" stroke-linecap="round"/><path d="M68 84h36M86 66v36" stroke="${palette.amber}" stroke-width="6" stroke-linecap="round"/>`,
    window: `<rect x="44" y="54" width="112" height="96" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M44 88h112M100 88v62" stroke="${palette.line}" stroke-width="5"/><circle cx="76" cy="119" r="10" fill="${palette.blue}"/><path d="M118 120h24" stroke="${palette.amber}" stroke-width="7" stroke-linecap="round"/>`,
    toolbox: `<rect x="38" y="76" width="124" height="72" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M78 76V58h44v18M38 104h124" fill="none" stroke="${palette.green}" stroke-width="5"/><path d="M78 126h44" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/>`,
    order: `<rect x="58" y="44" width="84" height="116" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M76 78h48M76 104h48M76 130h30" stroke="${palette.blue}" stroke-width="6"/><circle cx="66" cy="78" r="4" fill="${palette.amber}"/>`,
    delivery: `<rect x="42" y="82" width="82" height="52" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M124 98h26l16 20v16h-42z" fill="#eaf3ff" stroke="${palette.blue}" stroke-width="5"/><circle cx="70" cy="142" r="8" fill="${palette.amber}"/><circle cx="144" cy="142" r="8" fill="${palette.amber}"/>`,
    form: `<rect x="52" y="42" width="96" height="116" rx="6" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M74 76h24M108 76h20M74 104h24M108 104h20M74 132h24M108 132h20" stroke="${palette.blue}" stroke-width="5" stroke-linecap="round"/>`,
    blocks: `<rect x="52" y="58" width="36" height="36" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="112" y="58" width="36" height="36" fill="${palette.paper}" stroke="${palette.blue}" stroke-width="5"/><rect x="82" y="112" width="36" height="36" fill="${palette.paper}" stroke="${palette.amber}" stroke-width="5"/>`,
    brain: `<path d="M70 128c-24-8-28-54 0-62 8-30 58-24 60 4 30 4 34 54 8 66-20 22-54 20-68-8z" fill="#dff2e8" stroke="${palette.green}" stroke-width="5"/><path d="M84 74v58M116 74v58M72 104h56" stroke="${palette.blue}" stroke-width="5"/>`,
    library: `<rect x="38" y="58" width="124" height="90" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M62 58v90M88 58v90M114 58v90M140 58v90" stroke="${palette.line}" stroke-width="5"/><path d="M54 132h92" stroke="${palette.blue}" stroke-width="7"/>`,
    cabinet: `<rect x="44" y="46" width="112" height="112" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M44 84h112M44 122h112" stroke="${palette.line}" stroke-width="5"/><path d="M88 66h24M88 104h24M88 142h24" stroke="${palette.amber}" stroke-width="5"/>`,
    table: `<rect x="42" y="56" width="116" height="92" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M42 86h116M42 116h116M80 56v92M118 56v92" stroke="${palette.line}" stroke-width="5"/>`,
    column: `<rect x="42" y="56" width="116" height="92" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="82" y="56" width="36" height="92" fill="#dff2e8"/><path d="M42 86h116M42 116h116M80 56v92M118 56v92" stroke="${palette.line}" stroke-width="5"/>`,
    row: `<rect x="42" y="56" width="116" height="92" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><rect x="42" y="86" width="116" height="30" fill="#dff2e8"/><path d="M42 86h116M42 116h116M80 56v92M118 56v92" stroke="${palette.line}" stroke-width="5"/>`,
    question: `<rect x="42" y="68" width="116" height="64" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M70 100h42M126 100h10" stroke="${palette.blue}" stroke-width="7" stroke-linecap="round"/><text x="92" y="54" font-size="28" fill="${palette.amber}" font-family="sans-serif">?</text>`,
    "id-card": `<rect x="42" y="62" width="116" height="82" rx="8" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><circle cx="76" cy="98" r="15" fill="#dff2e8" stroke="${palette.blue}" stroke-width="5"/><path d="M104 88h34M104 112h24" stroke="${palette.line}" stroke-width="6"/>`,
    ticket: `<path d="M40 70h120v24a12 12 0 0 0 0 24v24H40v-24a12 12 0 0 0 0-24z" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/><path d="M76 90h54M76 118h38" stroke="${palette.blue}" stroke-width="6"/>`,
    key: `<circle cx="72" cy="100" r="26" fill="${palette.paper}" stroke="${palette.green}" stroke-width="6"/><path d="M98 100h62M138 100v20M154 100v14" stroke="${palette.amber}" stroke-width="8" stroke-linecap="round"/>`,
    gate: `<path d="M44 154V58h112v96M44 94h112M78 58v96M122 58v96" fill="none" stroke="${palette.green}" stroke-width="6"/><circle cx="100" cy="108" r="10" fill="${palette.amber}"/>`
  }[type] || `<circle cx="100" cy="100" r="58" fill="${palette.paper}" stroke="${palette.green}" stroke-width="5"/>`;

  return `
    <svg viewBox="0 0 200 200" role="img" aria-label="${label}">
      <rect x="8" y="8" width="184" height="184" rx="18" fill="${palette.soft}" />
      ${icon}
      <text x="100" y="182" text-anchor="middle" font-size="16" font-weight="700" fill="${palette.ink}" font-family="sans-serif">${label}</text>
    </svg>
  `;
}

const STORAGE_KEY = "ai-vocab-master-progress-v1";
const STAGE_TEST_LENGTH = 10;
const FINAL_TEST_LENGTH = TERMS.length;
const PASS_SCORE = 100;
const todayKey = () => new Date().toISOString().slice(0, 10);
const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

let progress = loadProgress();
let selectedStage = firstAvailableStageId();
let mode = "stage-test";
let currentQuestion = null;
let testSession = null;

const els = {
  masteryPercent: document.getElementById("masteryPercent"),
  ringValue: document.getElementById("ringValue"),
  knownCount: document.getElementById("knownCount"),
  dueCount: document.getElementById("dueCount"),
  weakCount: document.getElementById("weakCount"),
  streakCount: document.getElementById("streakCount"),
  stageList: document.getElementById("stageList"),
  questionText: document.getElementById("questionText"),
  questionLabel: document.getElementById("questionLabel"),
  questionDefinition: document.getElementById("questionDefinition"),
  questionAnalogy: document.getElementById("questionAnalogy"),
  quizVisual: document.getElementById("quizVisual"),
  quizStage: document.getElementById("quizStage"),
  quizStatus: document.getElementById("quizStatus"),
  testProgressBar: document.getElementById("testProgressBar"),
  choices: document.getElementById("choices"),
  answerPanel: document.getElementById("answerPanel"),
  answerTitle: document.getElementById("answerTitle"),
  answerDescription: document.getElementById("answerDescription"),
  answerExample: document.getElementById("answerExample"),
  learnTitle: document.getElementById("learnTitle"),
  learnGrid: document.getElementById("learnGrid"),
  termGrid: document.getElementById("termGrid"),
  categoryBars: document.getElementById("categoryBars"),
  weakTerms: document.getElementById("weakTerms"),
  searchInput: document.getElementById("searchInput"),
  sessionTitle: document.getElementById("sessionTitle"),
  sessionNote: document.getElementById("sessionNote"),
  finalTestButton: document.getElementById("finalTestButton"),
  resultCard: document.getElementById("resultCard"),
  resultType: document.getElementById("resultType"),
  resultTitle: document.getElementById("resultTitle"),
  resultScore: document.getElementById("resultScore"),
  resultDetail: document.getElementById("resultDetail"),
  resultPassStreak: document.getElementById("resultPassStreak"),
  resultWrongCount: document.getElementById("resultWrongCount"),
  resultWrongTerms: document.getElementById("resultWrongTerms")
};

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return normalizeProgress(saved ? JSON.parse(saved) : {});
}

function normalizeProgress(base) {
  return {
    terms: base.terms || {},
    stages: base.stages || {},
    final: base.final || { attempts: 0, passed: false, bestScore: 0 },
    days: base.days || [],
    lastStudyDate: base.lastStudyDate || ""
  };
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getStageProgress(stageId) {
  return progress.stages[stageId] || {
    passStreak: 0,
    cleared: false,
    attempts: 0,
    bestScore: 0,
    lastScore: 0
  };
}

function setStageProgress(stageId, updates) {
  progress.stages[stageId] = { ...getStageProgress(stageId), ...updates };
}

function firstAvailableStageId() {
  const index = STAGES.findIndex((stage) => !getStageProgressSafe(stage.id).cleared);
  return STAGES[Math.max(0, index)]?.id || STAGES[0].id;
}

function getStageProgressSafe(stageId) {
  const raw = progress?.stages?.[stageId];
  return raw || { passStreak: 0, cleared: false, attempts: 0, bestScore: 0, lastScore: 0 };
}

function isStageUnlocked(stageIndex) {
  if (stageIndex === 0) return true;
  return getStageProgress(STAGES[stageIndex - 1].id).cleared;
}

function allStagesCleared() {
  return STAGES.every((stage) => getStageProgress(stage.id).cleared);
}

function stageTerms(stageId) {
  return TERMS.filter((term) => term.stageId === stageId);
}

function stageMasteryPercent(stageId) {
  const terms = stageTerms(stageId);
  const mastered = terms.filter((term) => ["mastered", "complete"].includes(getRecord(term.id).status)).length;
  return Math.round((mastered / terms.length) * 100);
}

function getRecord(termId) {
  return progress.terms[termId] || {
    correctStreak: 0,
    totalCorrect: 0,
    totalWrong: 0,
    selfChecked: false,
    status: "weak",
    due: todayKey()
  };
}

function statusLabel(record) {
  if (record.status === "complete") return "完全修得";
  if (record.status === "mastered") return "修得";
  if (record.status === "learning") return "点検中";
  return "未修得";
}

function statusClass(record) {
  return record.status || "weak";
}

function markStudied() {
  const today = todayKey();
  if (!progress.days.includes(today)) progress.days.push(today);
  progress.lastStudyDate = today;
}

function updateTermProgress(term, correct) {
  const record = getRecord(term.id);
  markStudied();
  if (correct) {
    record.correctStreak += 1;
    record.totalCorrect += 1;
    if (record.correctStreak >= 2) {
      record.status = "mastered";
      record.due = addDays(3);
    } else {
      record.status = "learning";
      record.due = addDays(1);
    }
  } else {
    record.correctStreak = 0;
    record.totalWrong += 1;
    record.status = "weak";
    record.due = todayKey();
  }
  progress.terms[term.id] = record;
  saveProgress();
}

function markSeen(termId) {
  const record = getRecord(termId);
  markStudied();
  if (record.status === "weak" && record.totalCorrect === 0 && record.totalWrong === 0) {
    record.status = "learning";
    record.due = todayKey();
  }
  progress.terms[termId] = record;
  saveProgress();
  renderAll();
}

function shuffle(items) {
  return items.slice().sort(() => Math.random() - 0.5);
}

function buildQuestion(term) {
  const wrongs = TERMS.filter((item) => item.id !== term.id)
    .sort((a, b) => sameStageChoiceScore(term, b) - sameStageChoiceScore(term, a) || Math.random() - 0.5)
    .slice(0, 7);
  const choices = [term, ...wrongs].sort(() => Math.random() - 0.5);
  return { term, choices, answered: false };
}

function sameStageChoiceScore(answer, choice) {
  return answer.stageId === choice.stageId ? 3 : 0;
}

function startStageTest(stageId = selectedStage) {
  const stageIndex = STAGES.findIndex((stage) => stage.id === stageId);
  if (!isStageUnlocked(stageIndex)) return;
  selectedStage = stageId;
  mode = "stage-test";
  const questions = shuffle(stageTerms(stageId)).slice(0, STAGE_TEST_LENGTH);
  testSession = {
    type: "stage",
    stageId,
    questions,
    index: 0,
    correct: 0,
    wrongIds: []
  };
  showQuizCard();
  pickQuestion();
  activateView("quiz");
}

function startFinalTest() {
  if (!allStagesCleared()) return;
  mode = "final-test";
  const questions = TERMS.slice()
    .sort((a, b) => scoreTerm(b) - scoreTerm(a))
    .slice(0, FINAL_TEST_LENGTH);
  testSession = {
    type: "final",
    stageId: null,
    questions,
    index: 0,
    correct: 0,
    wrongIds: []
  };
  showQuizCard();
  pickQuestion();
  activateView("quiz");
}

function startWeakTest() {
  const today = todayKey();
  const weakTerms = TERMS.filter((term) => {
    const record = getRecord(term.id);
    return record.status !== "complete" && record.due <= today;
  }).sort((a, b) => scoreTerm(b) - scoreTerm(a));
  testSession = {
    type: "weak",
    stageId: selectedStage,
    questions: weakTerms.length ? weakTerms.slice(0, STAGE_TEST_LENGTH) : stageTerms(selectedStage),
    index: 0,
    correct: 0,
    wrongIds: []
  };
  mode = "weak-test";
  showQuizCard();
  pickQuestion();
  activateView("quiz");
}

function pickQuestion() {
  if (!testSession || testSession.index >= testSession.questions.length) {
    startStageTest(selectedStage);
    return;
  }
  currentQuestion = buildQuestion(testSession.questions[testSession.index]);
  renderQuestion();
}

function scoreTerm(term) {
  const record = getRecord(term.id);
  const statusScore = { weak: 100, learning: 70, mastered: 35, complete: 0 }[record.status] ?? 100;
  const dueScore = record.due <= todayKey() ? 30 : 0;
  return statusScore + dueScore + record.totalWrong * 5;
}

function maskAnswerHints(term) {
  let text = term.definition;
  text = text.replace(/^[A-Za-z0-9 /.-]+の略。/, "略称の正式名称は回答後に表示します。");
  text = text.replace(/^[A-Za-z0-9 /.-]+の略で、/, "略称の正式名称は回答後に表示します。");
  text = text.replace(/^[A-Za-z0-9 /.-]+の略。?/, "略称の正式名称は回答後に表示します。");
  return text;
}

function renderQuestion() {
  const { term, choices } = currentQuestion;
  const record = getRecord(term.id);
  const total = testSession?.questions.length || STAGE_TEST_LENGTH;
  els.quizStage.textContent = mode === "final-test" ? `終了判定テスト: 全${TERMS.length}語` : `Stage ${term.stageIndex}: ${term.stageTitle}`;
  els.quizStatus.textContent = `${(testSession?.index || 0) + 1} / ${total}`;
  els.quizStatus.className = "status";
  els.testProgressBar.style.width = `${((testSession?.index || 0) / total) * 100}%`;
  els.questionLabel.textContent = "意味に合う用語を選んでください";
  els.questionText.textContent = "この内容に合う用語は？";
  els.questionDefinition.textContent = maskAnswerHints(term);
  els.questionAnalogy.textContent = term.analogy;
  els.quizVisual.innerHTML = visualSvg(term.visual);
  els.choices.innerHTML = "";
  els.answerPanel.hidden = true;
  document.getElementById("nextButton").textContent = (testSession?.index || 0) + 1 >= total ? "結果を見る" : "次へ";
  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice.term;
    button.addEventListener("click", () => answer(choice.id === term.id, button));
    els.choices.appendChild(button);
  });
}

function answer(correct, button) {
  if (currentQuestion.answered) return;
  currentQuestion.answered = true;
  updateTermProgress(currentQuestion.term, correct);
  if (testSession) {
    if (correct) {
      testSession.correct += 1;
    } else {
      testSession.wrongIds.push(currentQuestion.term.id);
    }
  }
  [...els.choices.children].forEach((child) => {
    const isCorrect = child.textContent === currentQuestion.term.term;
    child.disabled = true;
    if (isCorrect) child.classList.add("correct");
  });
  if (!correct) button.classList.add("wrong");
  els.answerTitle.textContent = `${currentQuestion.term.term} / ${correct ? "正解" : "確認"}`;
  document.getElementById("answerReading").textContent = currentQuestion.term.reading ? `読み方: ${currentQuestion.term.reading}` : "";
  els.answerDescription.textContent = currentQuestion.term.definition;
  els.answerExample.innerHTML = `<strong>使い方の例:</strong> ${currentQuestion.term.example}<br><strong>たとえ:</strong> ${currentQuestion.term.analogy}`;
  els.answerPanel.hidden = false;
  renderAll();
}

function advanceQuestion() {
  if (!testSession) {
    pickQuestion();
    return;
  }
  testSession.index += 1;
  if (testSession.index >= testSession.questions.length) {
    finishTest();
    return;
  }
  pickQuestion();
}

function finishTest() {
  const total = testSession.questions.length;
  const score = Math.round((testSession.correct / total) * 100);
  const passed = score >= PASS_SCORE;
  markStudied();

  if (testSession.type === "stage") {
    const stage = getStageProgress(testSession.stageId);
    setStageProgress(testSession.stageId, {
      attempts: stage.attempts + 1,
      bestScore: Math.max(stage.bestScore, score),
      lastScore: score,
      passStreak: passed ? stage.passStreak + 1 : 0,
      cleared: passed
    });
    if (passed) {
      stageTerms(testSession.stageId).forEach((term) => {
        const record = getRecord(term.id);
        progress.terms[term.id] = {
          ...record,
          correctStreak: Math.max(record.correctStreak, 2),
          totalCorrect: Math.max(record.totalCorrect, 1),
          status: "mastered",
          due: addDays(3)
        };
      });
      const nextStage = STAGES[STAGES.findIndex((stageItem) => stageItem.id === testSession.stageId) + 1];
      if (nextStage) selectedStage = nextStage.id;
    }
  }

  if (testSession.type === "final") {
    progress.final = {
      attempts: progress.final.attempts + 1,
      passed,
      bestScore: Math.max(progress.final.bestScore, score),
      lastScore: score
    };
    testSession.wrongIds.forEach((termId) => {
      const term = TERMS.find((item) => item.id === termId);
      const record = getRecord(termId);
      progress.terms[termId] = {
        ...record,
        correctStreak: 0,
        status: "weak",
        due: todayKey()
      };
      if (term && stageMasteryPercent(term.stageId) < PASS_SCORE) {
        setStageProgress(term.stageId, { cleared: false, passStreak: 0 });
      }
    });
    const firstUncleared = STAGES.find((stage) => !getStageProgress(stage.id).cleared);
    if (firstUncleared) selectedStage = firstUncleared.id;
  }

  saveProgress();
  renderResult(score, passed);
  renderAll();
}

function renderResult(score, passed) {
  const wrongTerms = testSession.wrongIds.map((id) => TERMS.find((term) => term.id === id)).filter(Boolean);
  const isFinal = testSession.type === "final";
  const stage = testSession.stageId ? getStageProgress(testSession.stageId) : null;
  document.querySelector(".quiz-card").hidden = true;
  els.resultCard.hidden = false;
  els.resultType.textContent = isFinal ? "終了判定テスト" : "確認テスト";
  els.resultTitle.textContent = passed ? "合格" : "不合格";
  els.resultScore.textContent = `${testSession.correct}/${testSession.questions.length}`;
  els.resultDetail.textContent = `${score}% / 合格条件 ${PASS_SCORE}%`;
  els.resultPassStreak.textContent = isFinal ? (progress.final.passed ? "合格" : "未合格") : (stage?.cleared ? "クリア" : "未クリア");
  els.resultWrongCount.textContent = String(wrongTerms.length);
  els.resultWrongTerms.innerHTML = wrongTerms.length
    ? wrongTerms.map((term) => `<div class="weak-item"><strong>${term.term}</strong><span>${term.stageTitle}</span></div>`).join("")
    : `<div class="weak-item"><strong>なし</strong><span>全問正解</span></div>`;
}

function showQuizCard() {
  document.querySelector(".quiz-card").hidden = false;
  els.resultCard.hidden = true;
}

function renderAll() {
  renderStats();
  renderStages();
  renderLearn();
  renderTerms();
  renderWeakness();
}

function renderStats() {
  const mastered = TERMS.filter((term) => ["mastered", "complete"].includes(getRecord(term.id).status)).length;
  const due = TERMS.filter((term) => getRecord(term.id).due <= todayKey() && getRecord(term.id).status !== "complete").length;
  const weak = TERMS.filter((term) => getRecord(term.id).status === "weak").length;
  const percent = Math.round((mastered / TERMS.length) * 100);
  const currentStage = STAGES.find((stage) => stage.id === selectedStage) || STAGES[0];
  const currentStageIndex = STAGES.findIndex((stage) => stage.id === currentStage.id) + 1;
  const clearedCount = STAGES.filter((stage) => getStageProgress(stage.id).cleared).length;
  els.masteryPercent.textContent = `${percent}%`;
  els.ringValue.style.strokeDashoffset = `${327 - 327 * (percent / 100)}`;
  els.knownCount.textContent = mastered;
  els.dueCount.textContent = due;
  els.weakCount.textContent = weak;
  els.streakCount.textContent = String(calcStreak());
  els.finalTestButton.disabled = !allStagesCleared();
  els.sessionTitle.innerHTML = allStagesCleared()
    ? "全ステージクリア。終了判定を受けられます"
    : `<span class="stage-next">次は Stage ${currentStageIndex}</span><span class="stage-next-title">${currentStage.title}</span>`;
  els.sessionNote.textContent = `${clearedCount}/${STAGES.length}ステージクリア。各ステージは10問全問正解でクリアです。`;
}

function calcStreak() {
  let streak = 0;
  const dates = new Set(progress.days);
  const cursor = new Date();
  while (dates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function renderStages() {
  els.stageList.innerHTML = "";
  STAGES.forEach((stage) => {
    const stageIndex = STAGES.findIndex((item) => item.id === stage.id);
    const terms = stageTerms(stage.id);
    const mastered = terms.filter((term) => ["mastered", "complete"].includes(getRecord(term.id).status)).length;
    els.stageList.insertAdjacentHTML("beforeend", stageButtonHtml(stage.id, stage.title, terms.length, mastered, stageIndex));
  });
  document.querySelectorAll(".stage-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.disabled) return;
      selectedStage = button.dataset.stage;
      mode = "stage-test";
      renderAll();
    });
  });
}

function stageButtonHtml(id, title, total, mastered, stageIndex) {
  const unlocked = isStageUnlocked(stageIndex);
  const stage = getStageProgress(id);
  const state = !unlocked ? "ロック中" : stage.cleared ? "クリア" : `最高${stage.bestScore || 0}%`;
  return `
    <button class="stage-button ${selectedStage === id ? "active" : ""} ${stage.cleared ? "cleared" : ""}" type="button" data-stage="${id}" ${unlocked ? "" : "disabled"}>
      <strong>Stage ${stageIndex + 1}: ${title}</strong>
      <small>${state} / ${mastered}/${total}語 修得</small>
    </button>
  `;
}

function renderLearn() {
  const terms = stageTerms(selectedStage);
  els.learnTitle.textContent = `${terms[0].stageTitle}を確認`;
  els.learnGrid.innerHTML = terms.map((term) => {
    const record = getRecord(term.id);
    return `
      <article class="learn-card">
        <header>
          <h3>${displayTerm(term)}</h3>
          <span class="status ${statusClass(record)}">${statusLabel(record)}</span>
        </header>
        <p>${term.definition}</p>
        <div class="learning-detail"><span>使い方の例</span><p>${term.example}</p></div>
        <div class="learning-detail analogy-detail"><span>未経験者向けの例え</span><p>${term.analogy}</p></div>
        <div class="tag-row">${term.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </article>
    `;
  }).join("");
}

function renderTerms() {
  const keyword = els.searchInput.value.trim().toLowerCase();
  const items = TERMS.filter((term) => {
    const inStage = selectedStage === "all" || term.stageId === selectedStage;
    const inSearch = !keyword || [term.term, term.definition, term.example, ...term.tags].join(" ").toLowerCase().includes(keyword);
    return inStage && inSearch;
  });
  els.termGrid.innerHTML = items.map((term) => {
    const record = getRecord(term.id);
    return `
      <article class="term-card">
        <header>
          <h3>${displayTerm(term)}</h3>
          <span class="status ${statusClass(record)}">${statusLabel(record)}</span>
        </header>
        <p>${term.definition}</p>
        <div class="learning-detail"><span>使い方の例</span><p>${term.example}</p></div>
        <div class="learning-detail analogy-detail"><span>未経験者向けの例え</span><p>${term.analogy}</p></div>
        <div class="tag-row">${term.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </article>
    `;
  }).join("");
}

function renderWeakness() {
  els.categoryBars.innerHTML = STAGES.map((stage) => {
    const stageTerms = TERMS.filter((term) => term.stageId === stage.id);
    const mastered = stageTerms.filter((term) => ["mastered", "complete"].includes(getRecord(term.id).status)).length;
    const percent = Math.round((mastered / stageTerms.length) * 100);
    return `
      <div class="bar-row">
        <div><strong>${stage.title}</strong><span>${percent}%</span></div>
        <div class="bar-track"><span style="width:${percent}%"></span></div>
      </div>
    `;
  }).join("");

  els.weakTerms.innerHTML = TERMS.slice()
    .sort((a, b) => scoreTerm(b) - scoreTerm(a))
    .slice(0, 8)
    .map((term) => {
      const record = getRecord(term.id);
      return `<div class="weak-item"><strong>${term.term}</strong><span class="status ${statusClass(record)}">${statusLabel(record)}</span></div>`;
    })
    .join("");
}

function activateView(view) {
  const button = document.querySelector(`[data-view="${view}"]`);
  if (button) button.click();
}

document.getElementById("learnButton").addEventListener("click", () => {
  activateView("learn");
});

document.getElementById("startButton").addEventListener("click", () => {
  startStageTest(selectedStage);
});

document.getElementById("stageTestButton").addEventListener("click", () => {
  startStageTest(selectedStage);
});

document.getElementById("finalTestButton").addEventListener("click", () => {
  startFinalTest();
});

document.getElementById("reviewButton").addEventListener("click", () => {
  startWeakTest();
});

document.getElementById("nextButton").addEventListener("click", advanceQuestion);
document.getElementById("retryTestButton").addEventListener("click", () => {
  if (testSession?.type === "final") {
    startFinalTest();
  } else {
    startStageTest(selectedStage);
  }
});
document.getElementById("reviewWrongButton").addEventListener("click", () => {
  if (!testSession?.wrongIds.length) {
    activateView("learn");
    return;
  }
  const firstWrong = TERMS.find((term) => term.id === testSession.wrongIds[0]);
  if (firstWrong) selectedStage = firstWrong.stageId;
  renderAll();
  activateView("learn");
});
els.searchInput.addEventListener("input", renderTerms);

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(`${button.dataset.view}View`).classList.add("active");
  });
});

document.getElementById("resetButton").addEventListener("click", () => {
  if (!confirm("進捗をリセットしますか？")) return;
  progress = { terms: {}, stages: {}, final: { attempts: 0, passed: false, bestScore: 0 }, days: [], lastStudyDate: "" };
  selectedStage = STAGES[0].id;
  testSession = null;
  saveProgress();
  showQuizCard();
  renderAll();
});

renderAll();
