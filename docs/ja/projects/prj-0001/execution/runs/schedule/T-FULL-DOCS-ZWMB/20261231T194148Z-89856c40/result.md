---
specdojo:
  id: prj-0001:xer-t-full-docs-zwmb-20261231t194148z-89856c40
  type: exec-result
  task_id: T-FULL-DOCS-ZWMB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-ZWMB/20261231T194148Z-89856c40/plan.md
  started_at: "2026-12-31T19:42:05.275Z"
  completed_at: "2026-12-31T19:48:51.074Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md
---

# Edit Result

## 1. 実施内容

- 保守性要件の下書き `cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md` を `status: draft` で新規作成した。
- executor の報告によると、要件 7 件、測定・検証方法、設計への制約（ログの粒度・置き場、変更の設計）、`PO` の判断事項、関連文書の導線を記載している。
- 時間の基準 3 件（`nfr-mnt-001`〜`nfr-mnt-003`）は `_ASSUMPTION_` の提案値であり、未承認である。MTTR の上限は `_UNDECIDED_` とした。
- runner の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は成功した。変更の種類に当たらない検査は非適用である。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md`: 保守性要件の下書きを新規作成した。障害の切り分け、公開した版と設定の切り戻し、不具合の修正の公開にかかる時間と、原因や変更の理由をたどる記録の水準を扱う。要件 7 件、測定・検証方法、ログの粒度・置き場と変更の設計への制約、`PO` の判断事項、関連文書の導線を記載した。

## 3. 申し送り

- 追従が要る文書は本タスクの対象外のため変更していない。詳細は executor の申し送りを参照する。
- `nfr-mnt-001`〜`nfr-mnt-003` の提案値の採否は `PO` の判断待ちで、`decision` の項目は未起票である。
- 進め方: `_CONTEXT_` の指示はなく、外部の調査はしていない。rulebook・recipe・sample・template に従い、値の根拠は CHANGELOG・登録簿・Git のタグ・既存の運用文書から取った。
- 提案値の根拠（`nfr-mnt-003` 修正の公開 7 日）: `cli:CHANGELOG.md` の 0.22.1〜0.23.3（パッチ 8 版）の「不具合修正」にある 40 件について、個票の `registered_at` から版のタグの日時までを計算した。最短は PJR-WSK2 の約 1 時間、最長は PJR-7F1M の約 37 時間。タグの日時は commit の日時の場合があり、npm の公開はそれより後になる（0.22.1 と 0.22.2 で約 1 時間後）。本文の測定の終点は npm の公開時刻とした。
- 提案値の根拠（`nfr-mnt-002` 切り戻し 24 時間）: 切り戻しの実績は見つからない。代わりに、リリースの項目の登録からタグまでを PJR-5TC5・PJR-15MW・PJR-93NT・PJR-ZP53・PJR-J6ZZ・PJR-24MP・PJR-AC8A の 7 版で確かめ、最長は約 5.5 時間（PJR-93NT）だった。通常のリリースの所要時間であり、切り戻しの実績ではない。
- 提案値の根拠（`nfr-mnt-001` 切り分け 24 時間）: 実績の記録がなく、`opr-index` の日次点検の間隔に合わせた。
- `PO` の判断待ち: (1) `nfr-mnt-001`〜`nfr-mnt-003` の提案値の採否（本書を確定するとき）、(2) P1 の MTTR の上限（可用性の RTO が決まったとき）、(3) 経過時間で測るか運用時間帯で測るか（当番と運用時間帯が決まったとき）。P1 の条件も `opr-index` では提案の段階である。`decision` の項目は未起票。
- `OPS` への申し送り: `opr-index` と `opr-incident-response` に、`issue` へ書く時刻（切り分けの完了、切り戻しの決定、復旧の完了）、再開の前に診断項目がそろうかの確認、パッチに入れると決めた版を個票に書く決まりを足す必要がある。足すまで `nfr-mnt-001`・`nfr-mnt-002`・`nfr-mnt-004` は測れず、`nfr-mnt-003` の未公開の項目も数えられない。
- 追従が要る文書（対象外のため変更していない）: `nfr-index` の分冊一覧の保守性の備考（未作成のまま）・カテゴリ一覧の代表指標・導線の表、`cbt-contracts` の「サービスの品質」への `nfr-mnt-*` の行の追加と「対象外と担保先」の未作成の記述、`cbt-policy` の未作成の分冊の記述、`sysd-cross-cutting-policy` の Q3 の接続。`sac-maintainability` と `nfr-availability` は未作成のためバッククォートで仮置きした。
- 型の気づき 1: `specdojo:nfr-maintainability-rulebook` の「全体方針」は、中核の 3 要件（切り分け・切り戻し・軽微変更の反映）を未決に回さないことと、利用者が決める閾値を推測で埋めず `_UNDECIDED_` で残すことを同時に求めている。中核の値が未承認の題材では両立しない。直し方の案: 中核の要件は根拠を添えた `_ASSUMPTION_` の提案値でよいことと、承認までの判定の扱いを書く。
- 型の気づき 2: `specdojo:nfr-maintainability-rulebook` の用語定義「ロールバック時間」は、稼働中のサービスを直前の版へ戻す形だけを想定している。公開済みの版を消さず新しいパッチで直す配布物（npm の package など）では、完了の時点が決まらない。直し方の案: 配布物では、戻すパッチの公開を完了とする例を足す。
- 型の気づき 3: `specdojo:nfr-maintainability-rulebook` の本文要件と `specdojo:nfr-maintainability-template` に、ログの粒度や変更の設計の制約を書く場所がない。成果物カタログの `done_criteria` はこれらの制約として参照できることを求めている。直し方の案: 「保守性要件一覧」の記述ガイドに、設計への制約を表の下に書く形と、記録の充足・変更の根拠の追跡の指標の例を足す。
- 適用外の検証: `specdojo catalog validate`（成果物の変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に及ばないため）
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴ファイルを変更していないため）

## 4. 進め方と型の適用

任された範囲は、成果物カタログの `done_criteria` を満たす保守性要件の下書きである。`_CONTEXT_` の指示はなく、外部の調査はしていない。 参照した型は `specdojo:nfr-maintainability-rulebook`、recipe（`nfr-recipe`）、sample、template である。値の根拠は CHANGELOG、登録簿、Git のタグ、既存の運用文書から取った。 提案値と選定理由は次のとおり。いずれも `_ASSUMPTION_` で、承認されていない。 - `nfr-mnt-001`（切り分け 24 時間）: 実績の記録がないため、`opr-index` の日次点検の間隔に合わせた。 - `nfr-mnt-002`（切り戻し 24 時間）: 切り戻しの実績は見つからない。代わりに 7 版のリリース項目の登録からタグまでを確かめ、最長は約 5.5 時間（PJR-93NT）だった。これは通常のリリースの所要時間である。 - `nfr-mnt-003`（修正の公開 7 日）: `cli:CHANGELOG.md` の 0.22.1〜0.23.3 の「不具合修正」40 件で、個票の `registered_at` から版のタグの日時までを計算した。最短は約 1 時間（PJR-WSK2）、最長は約 37 時間（PJR-7F1M）。タグの日時は commit の日時の場合があり、npm の公開はそれより後になるため、本文の測定の終点は npm の公開時刻とした。 未決事項は、提案値 3 件の採否、P1 の MTTR の上限（可用性の RTO が決まったとき）、経過時間と運用時間帯のどちらで測るか（当番と運用時間帯が決まったとき）である。P1 の条件も `opr-index` では提案の段階である。
