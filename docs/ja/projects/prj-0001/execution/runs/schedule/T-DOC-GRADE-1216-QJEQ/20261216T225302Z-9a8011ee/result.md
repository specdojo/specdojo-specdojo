---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-qjeq-20261216t225302z-9a8011ee
  type: exec-result
  task_id: T-DOC-GRADE-1216-QJEQ
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-QJEQ/20261216T225302Z-9a8011ee/plan.md
  started_at: "2026-12-16T22:53:14.661Z"
  completed_at: "2026-12-16T22:56:18.385Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/sample-authoring-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。`npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/standards/sample-authoring-standard.md` に `--changed-only` と `--dependency-changed` を付けた鮮度確認は、最初と判断直前の 2 回とも出力がありませんでした。`--incomplete` も出力がなく、評価パイプラインは完了しています。対象文書を `sha256sum` で確かめた値は、評価結果の `content_hash` と一致しました。grade の `verdict` は `needs-work`、`score` は 90（前回 79）、finding は blocker 0 / major 1 / minor 7 / note 0 です。

## 2. 判断根拠

- 完了条件 4 件のうち DC-001 と DC-003 は充足していますが、DC-002（F002）と DC-004（F003）が未充足のため、verdict は `incomplete` とします。
- DC-002: 対象文書は、すべての Markdown sample に「H1 はファイル内で 1 つだけ」と `##` 始まりの連番見出しを求めます。一方 [[specdojo:kata-guide]] の `Slidev の kata を検証する` は、Slidev の sample でスライドごとの H1 と見出しレベルを許しており、両者が食い違っています（F002）。
- DC-004: 「`target_format` が未記載の場合は markdown を対象とみなす。」は [[specdojo:rulebook-authoring-standard]] の `Frontmatter 規約` にある同じ文の再掲です（F003）。
- 直す前の版との差分は追加 21 行・削除 27 行で、先行タスク `T-DOC-GRADE-1216-69J0` の evidence と一致しました。直した箇所は rulebook 記述標準、ID・ファイル命名標準、ドキュメントメタ情報標準、cli の `package.json` と合っており、決まりの意味の変更や判断に要る情報の欠落は見つかりませんでした。`id`・`status`・見出しの名前も変わっていません。
- 先行タスクの変更は対象文書 1 件で、適用された検査はすべて passed でした。今回のタスクでは変更ファイルはありません。親 runner の検証では、`lint:md:changed`、`lint:fm:changed`、`validate:schema` が passed で、その他の検査は変更の種類が適用条件に当たらず `not_applicable` でした。
- 確認できなかった範囲: cli リポジトリの git 履歴と作業ツリーの状態は、コマンドに承認が要るため未確認です。変更範囲は evidence と差分で確かめました。この範囲は verdict を左右しておらず、verdict の理由は DC-002 と DC-004 の未充足です。

## 3. 未充足事項・改善指示

- 直し漏れ（F003、DC-004 未充足、完了を妨げる）: `出力フォーマットと命名` の「`target_format` が未記載の場合は markdown を対象とみなす。」を削り、直前の項目の `target_format` に [[specdojo:rulebook-authoring-standard]] の `Frontmatter 規約` への参照を添えます。
- 判断が要る（F002、DC-002 未充足、完了を妨げる）: 選択肢は、(A) Slidev の sample を見出し規則の例外と明記し、[[specdojo:kata-guide]] への参照を添える、(B) 例外を認めず、kata-guide と scaffold の lint 設定を見直す、の 2 つです。kata-guide と scaffold は既に例外を前提にしているため (A) を勧めます。(A) の場合は `cli:.github/instructions/sample.instructions.md` の `最終チェック` の H1 の項目も合わせて直します。例外の範囲を変えるため、人の判断を受けてから直してください。
- 判断が要る（F001、前の段からの申し送り、完了条件には直結しない）: `共通サンプル文脈` と人物台帳の適用対象を決めます。選択肢は、(1) SpecDojo 同梱の sample に限り、利用者の authority の sample は独自の題材を許す、(2) すべての sample に適用すると明記し、kata-guide の `edu-scratch` の例を見直す、の 2 つです。(1) の場合は `cli:.github/instructions/sample.instructions.md` の業務文脈の項目も直します。F002 と同じく利用者の sample に関わるため、まとめて判断するとよいです。
- 判断が要る（F006、完了条件には直結しない）: 任意章を含める条件「完成例として理解を助ける場合に限り」は、合否を判定できません。選択肢は、(A) 対応する rulebook が任意章を置く条件を定め、題材がその条件に当てはまる場合に限る、(B) 現在の書き手の裁量を残し、含めた理由を確かめられる書き方にする、の 2 つです。(A) では rulebook に条件のない任意章を置けなくなり、決まりの範囲が変わります。
- 直し漏れ（F004、完了条件には直結しない）: `運用ルール` にある `共通サンプル文脈` 更新時の確認先に、人物名と背景を持つ [[specdojo:needs-to-implementation-philosophy]] を加えます。
- 直し漏れ（F007、完了条件には直結しない）: `前提条件` の未確定ラベルを `_UNDECIDED_:`・`_ASSUMPTION_:` のようにインラインコードで囲みます。これを直しても F008 は残ります。
- 誤検出（F008、major、前回の F017 と同じ）: 該当行は sample の未確定事項を目印で示すよう求める規則で、対象文書の未解決事項ではありません。`cli:src/grade/plan.ts` の `vp-qe-config-validity` の検査が、kata 以外の文書の本文にある目印の文字列を一律に検出するためで、文書の修正では解消しません。検査側で記法の説明を除く改善を、別の項目として起票することを検討してください。
- F005 は DC-002 と DC-004 の不足をまとめた指摘で、F002 と F003 を直せば解消する見込みです。直した後に再採点してください。

## 4. approach に応じた確認

fully-guided の磨き込みは、対象文書に行われています。rulebook・recipe・sample が `_MISSING_` であることの扱いは、先行タスクの result に記録済みです。残る finding のうち、完了を妨げるのは完了条件に直結する F002 と F003 です。

## 5. decision

- verdict: incomplete
