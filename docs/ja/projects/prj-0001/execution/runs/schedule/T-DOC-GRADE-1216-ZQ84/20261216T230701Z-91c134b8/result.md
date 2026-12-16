---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-zq84-20261216t230701z-91c134b8
  type: exec-result
  task_id: T-DOC-GRADE-1216-ZQ84
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-ZQ84/20261216T230701Z-91c134b8/plan.md
  started_at: "2026-12-16T23:07:12.843Z"
  completed_at: "2026-12-16T23:11:31.406Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/document-metadata-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/document-metadata-standard.md` の採点指摘 F001〜F017 のうち 16 件を反映しました。F007 は「継続品質評価」の節を参照中心に縮めるところまでとし、別文書への移設は申し送りにしました。
- 主な修正は、引き継ぎ先を個票へ改めたこと、継続品質評価の再掲を schema と command-reference への参照に置き換えたこと、「禁止事項」の章と検証コマンドの表を追加したことです。
- 既存の見出し名は変えていません。章の追加により「バリデーション」の章番号が 9 から 10 になりました。
- 対象文書に対する `prettier` の整形と書式確認は成功しました。runner が実行した検査のうち適用対象のものはすべて成功し、その他は変更種別により非適用でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 未決事項などの引き継ぎ先を個票へ改めました。「継続品質評価」の節は再掲を削り、メタ情報に書かない決まり、サイドカーの所在、`content_hash` の確認、評価対象、`findings[].line` の意味を残して、ほかは schema と command-reference への参照にしました。名前空間化しない決まりと sample の `type` の決まりは「共通原則」に統合し、`translated_from` の書き方は `id-and-file-naming-standard` への参照にしました。「禁止事項」の章と検証コマンドの表を追加し、`pm-plan` の雛形の例は `status` を `draft` に直して `based_on` の `pm-roles` を `prj-overview` に替えました。

## 3. 申し送り

- 判断が要る指摘（F007）: `継続品質評価（grade）` の節を別文書へ移すかどうか。今回は再掲を削り、メタ情報に書かない決まり、サイドカーの所在、`content_hash` の確認、評価対象、`findings[].line` の意味だけを残した。選択肢は (a) この参照の節を残す、(b) 残りも command-reference または grade 用の文書へ移して節を削る。(b) は `文書の改訂・廃止とライフサイクル変更管理` の節番号 6.3 がずれるため、番号で参照する `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md` の更新も要る。
- 別文書の食い違い: `cli:docs/ja/specdojo/references/command-reference.md` の grade の末尾は「現行の評価対象は Markdown」で YAML は `--path` でエラーと書くが、実装（`cli:src/shared/document-metadata.ts` の `isGradeDocument`、`cli:src/grade/targets.ts`）は `id`・`type`・`status`・`rulebook` を持つ YAML を評価対象にしている。本書は実装に合わせた。command-reference 側の修正が必要。
- 参照元の章番号: `バリデーション` の章は、`禁止事項` の章の追加で 9 から 10 になった。見つけた参照元は章タイトルで参照しており影響はない。`bps-derived-project-scoped.md` が番号で参照する第 7 章と第 6.3 節は変わっていない。
- `kind: control` の `ready` は新しい決まりにせず、既存の正本から書いた。根拠は、`dct-rulebook` の定義（管理・統制文書）、`stsd-deliverable` の `ready` の意味（人や agent が書く成果物は人が確定）、`pjr-rulebook` の `個票 status の遷移基準` である。
- 統合・削除の根拠: 継続品質評価の項目表は `grade-result.schema.yaml`、再評価・完了条件・翻訳・level の補正の説明は command-reference の grade と重複するため削除した。名前空間化しない決まりと sample の `type` の決まりは `共通原則` に統合した。`translated_from` の書き方は `id-and-file-naming-standard` の `多言語文書のID方針（言語スコープ）` と重複するため参照にした。
- 型の適用: rulebook・recipe・sample は `_MISSING_`（非適用）のため、`standard-authoring-standard` の章構成を基準にした。指摘の照合のため、plan に宣言のない実装・schema・rulebook・template・command-reference も読み取り専用で参照した。
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md` の `pm-plan` の雛形の例は、`status` を `draft` に直し、実際の `pm-plan-template.md` にない `pm-roles` を例の `based_on` から外して `prj-overview` に替えた。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T23:08:22.866Z に再開

## 4. 進め方と型の適用

rulebook・recipe・sample は `_MISSING_`（非適用）のため、`standard-authoring-standard` の章構成を基準にし、既存の見出し名は保ちました。指摘の照合では、plan に宣言されていない実装・schema・rulebook・template・command-reference も読み取り専用で参照しました。 継続品質評価の項目表は `grade-result.schema.yaml` と、再評価・完了条件・翻訳・level の補正の説明は command-reference の grade の説明と重複するため削除し、参照にしました。`kind: control` の `ready` の意味は新しい決まりにせず、`dct-rulebook` の定義、`stsd-deliverable` の `ready` の意味、`pjr-rulebook` の「個票 status の遷移基準」を根拠に記述しました。評価対象の記述は、command-reference の記述ではなく実装に合わせました。 F007 の移設は今回は行わず、節を残すか別文書へ移すかの判断を申し送りにしました。
