---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-policy-075-20270101t035633z-e8bab019
  type: exec-result
  task_id: T-FULL-DOCS-cbt-policy-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-policy-075/20270101T035633Z-e8bab019/plan.md
  started_at: "2027-01-01T03:56:47.130Z"
  completed_at: "2027-01-01T04:12:45.566Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-policy.md
---

# Edit Result

## 1. 実施内容

- テスト方針を更新し、存在する文書への参照、運用中に判定する契約の区分、Windows の導通テスト例外、BAC の所属と対象版を整理しました。未解決の判断事項と、根拠不足で追加対応が必要な点を申し送ります。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: 未作成とされていた草案を取り込み待ちとして整理し、サービス品質とシナリオの説明を概要へ集約しました。運用中に測る契約を区分し、Windows の導通テスト例外を明記しました。既存方針と導通テスト詳細への参照を追加し、BAC の所属と対象版を示しました。

## 3. 申し送り

- 進め方と型の適用: 共通規約2文書、対象成果物、指定の rulebook・recipe・sample、prj-overview、execution/grade/results/cli/cbt-policy.yaml を参照した。rulebook を必須構造・関門・運用中の判定の基準、recipe を契約と記録の対応の確認、sample を形式の参考に用いた。既存の章構成と frontmatter を維持し、sample の固有値は転記していない。参照範囲に宣言されていない契約文書・実装・外部情報は追加で読まず、草案の存在や Windows の例外、既存方針の内容は grade と plan の記述を根拠にした。
- F002・F003: 7分冊と対応する SAC、ほかのプロセス領域の BAC を「未作成」から「取り込み待ち」へ修正した。概要に未取り込みの理由を示し、メモの既存の課題を契約・判定時期・関門・記録先の対応付けへ改めた。サービスの品質とシナリオの段は概要を参照し、未確認の領域を受入済みとしない既存の扱いを保持した。
- F004・F008（根拠不足の申し送り）: 運用中に測る契約を「なし」とする誤記を修正し、grade が挙げた保守性・運用・可用性の5項目を区分した。rulebook 5.2 に従い、公開前は手順の受入記録、運用中は各要件の測定方法・基準で判定することを記載した。ただし、7分冊すべての契約・正本の個別列挙と、対応する運用手順・受入記録の特定は未解消。参照許可された資料に必要な本文がなく、契約や手順名を推測しなかった。次の作業では当該正本を入力に宣言し、BA・QE が契約と関門を対応付ける必要がある。
- F005・F006・F007・F011・F012: Windows の Git Bash では doctor を通さない点を明記し、適用開始版の論点から公開前後の重複説明を削除した。代役の扱いは cbt-test-code の「代役」への参照に変更し、cbt-smoke の未作成注記をリンクへ変更した。シナリオの段と人の確認表の BAC 番号には bac-task-completion を付けた。削除・統合は古い存在状態の記述と重複説明に限る。
- 判断が要る指摘: F001 は適用開始版と決定契機を定める根拠がないため、PO の未決事項として保持した。F009 は rulebook 5.4 に沿って公開する版を対象とする合格記録を明示したが、過去の版からの引継ぎ条件は新たに決めず、QE が案を作り PO が決める論点として残した。F010 は人の確認表に I/F 照合の対象・契機・記録先・不整合の行き先を追加したが、担当役割とその決定者は根拠がなく未決とした。
- F013: 未解決の印だけを理由とする指摘は修正しないというフェーズ指示に従い、人の判断が必要な既存の前提・課題の印を保持した。例外の範囲や承認責任は変更していない。型の気づき: なし。
- 変更した成果物は cli:docs/ja/product/080-test-specs/cbt-policy.md のみ。親 runner に指定された lint・test・schema・typecheck は重複実行していない。project 側の pipeline-state.json は runner 管理の未追跡ファイルとして存在し、編集していない。
- 適用外の検証: `npm run validate:schema:file --prefix &lt;repo:cli&gt;`（変更した成果物は Markdown のみで、YAML ファイルの変更がない。）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（executor の変更は cli の product 文書のみで、docs/ja/projects/ 配下の成果物に及ばない。）
- 適用外の検証: `npm run validate:history-links`（executor は登録簿の履歴文書、既存 plan、result を変更していない。）

## 4. 進め方と型の適用

対象文書と、計画に宣言された共通規約、rulebook、recipe、sample、プロジェクト概要、および grade の記録を根拠に、既存の章構成を保って指摘に関係する箇所を修正しました。
