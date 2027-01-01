---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-smoke-070-20270101t014003z-0dfe6d88
  type: exec-result
  task_id: T-FULL-DOCS-cbt-smoke-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-smoke-070/20270101T014003Z-0dfe6d88/plan.md
  started_at: "2027-01-01T01:40:16.590Z"
  completed_at: "2027-01-01T01:55:09.156Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-smoke.md
---

# Edit Result

## 1. 実施内容

- 対象文書の重複を整理し、公開時の観測点と担当参照を明確にしました。未解消の指摘と判断が必要な点は申し送りに記録しました。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-smoke.md`: 重複した説明を削り、公開時の観測点を案内先・反映・導入後に対応づけました。将来課題の記述を集約し、公開時の確認担当をテスト方針への参照で示しました。

## 3. 申し送り

- 変更ファイルは cli:docs/ja/product/080-test-specs/cbt-smoke.md のみ。ID・status・見出し名は維持。pipeline 指示に従い result と grade result は編集していない。以下を reporter が result の「進め方と型の適用」「申し送り」へ記録すること。
- 参照資料: 対象成果物、指定の rulebook・recipe・sample、cbt-policy、cbt-contracts、prj-0001:prj-overview、共通規約、両リポジトリの AGENTS.md・package.json・SpecDojo 設定・hook 設定、対象の grade result。rulebook は必須構造と禁止事項、recipe は観測・版・隔離の確認、sample は形式だけに使用。プロジェクト概要の判断の共有・継承に合わせ、担当と未確定事項を参照可能にした。template は磨き込みのため読まず、未宣言の実装・運用文書・外部情報も参照していない。
- 対応内容: F001 は本書を未作成とする依存文書の参照更新をメモに追加。F005 は Claude Code 導入を全組共通と読めない条件表現へ変更。F006 は版の照合案をメモに統合。F007 は案内先の契約欠落の説明をメモへ集約。F014 は公開時の観測を案内先・反映・導入後で対応づけた。F015 は cbt-policy「人が確かめるもの」を根拠に PM を明示。
- F008: 表の導入文、関門の言い直し、版の照合案、準備・隔離の重複を削除・統合し、契機や段の説明はテスト方針の参照へ短縮した。観測点、失敗時の扱い、証跡、隔離・後始末、未決事項と暫定の扱いは維持。サイズ閾値の解消は再採点で確認すること。
- F002 は根拠不足で未解消。宣言資料には tmux の実物利用はあるが、doctor の tmux 指定とセッション作成・存在確認の詳細を裏付ける実装エビデンスがない。onboarding.yml を `evidence_refs` に追加して確認した後、観測点へ反映すること。F005 の Windows 固有の導入有無も未検証で、断定は追加していない。
- F003 は判断が要る指摘として据え置いた。cbt-policy は公開後の失敗を hotfix のパッチで直す一方、指摘が参照する opr-index.md と publish.mjs は参照範囲外。失敗の分類・再開・パッチ必須の範囲を変更せず、参照資料を追加して PO・OPS が整合する扱いを決めること。
- F004・F012 は未解消。rulebook は再実行で通ったテストの合格算入を禁止し、cbt-policy には実行環境の取り消しを流し直す記述がある。CONTRIBUTING.md は参照範囲外。道筋前の段の失敗を含む再実行の適用範囲を決めるには例外の判断が必要なため、既存の扱いを維持した。必要資料を追加し、関門と公開手順の整合を決めること。
- F009・F011・F013 は不足をメモへ集約したが未解消。公開時の Node.js 等の前提、init の provider・tmux・言語指定、手順の正本を裏付ける資料がないため具体値やパスを補っていない。QE が OPS と根拠をそろえて案を作り、PO が確定すること。配置先と運用環境の一致という OPS 向け完了条件は未充足。
- F010 は根拠不足で据え置いた。publish.mjs が push イベントだけを使うという指摘を検証できる `evidence_refs` が未宣言のため、既存の論点を削除せず、新たな実装動作の断定も加えていない。publish.mjs を参照可能にして検証し、指摘どおりなら当該メモと不要な DEV への対応要求を削除すること。
- F016 は未解消。版の同一性の照合案は F006 に合わせて一か所にまとめたが、承認根拠がないため確定事項に変更していない。契約の未作成や公開時の環境・手順の不足に関する論点も維持。必要な根拠と判断をそろえてから解消すること。
- 型の気づき: specdojo:cbt-smoke-rulebook の 5.1 はテストファイルと最上位 describe 名を必須とするが、本題材には workflow と手動確認が含まれる。specdojo:cbt-smoke-recipe の 2・4.2 および specdojo:cbt-smoke-sample も自動テストを中心とし、手動手順の置き場・識別方法を定めにくい。workflow のジョブ名や手動手順の正本を代替参照として認める条件を maintenance で検討する案。型自体は変更していない。
- 適用外の検証: `npm run validate:schema:file --prefix &lt;repo:cli&gt;`（変更は Markdown のみで、YAML ファイルを変更していない。）
- 適用外の検証: `npm run validate:history-links`（履歴ファイル、plan、result を変更していない。）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更は cli の product 文書だけで、docs/ja/projects/ 配下の成果物を変更していない。）

## 4. 進め方と型の適用

指定の rulebook は必須構造と禁止事項の確認に、recipe は観測・版・隔離の確認に、sample は形式の確認に使いました。対象文書、依存成果物、プロジェクト概要、共通規約、対象の grade result など宣言された資料を参照し、template と未宣言の実装・運用資料、外部情報は参照していません。F001、F005〜F008、F014、F015 に対応しました。F002、F003、F004、F009〜F013、F016 は根拠不足または判断待ちのため据え置き、次に必要な根拠や判断を申し送りに記録しています。F008 の分量基準の解消は再採点で確認が必要です。
