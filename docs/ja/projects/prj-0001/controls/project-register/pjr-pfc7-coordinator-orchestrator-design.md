---
specdojo:
  id: prj-0001:pjr-pfc7-coordinator-orchestrator-design
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T11:44:32Z"
  due_on: "2026-12-16"
  completed_at: "2026-12-13T11:53:44Z"
  conclusion: 統括オーケストレーターの設計の文書 coordinator-orchestrator-guide を cli feature/coordinator に作った。coordinator collect・plan draft・plan approve・grant、計画は prj-0000 の decision、承認の参照と上限は相手の register update で検査、予約名ごとの許す操作、移し方と結合テストの観点、子の todo 9 件の分け方を決めた
  derived_from:
    - PJR-FRTY
---

# PJR-PFC7 統括オーケストレーターの設計を決める

## 1. 概要

PJR-M9H2 で、統括オーケストレーター（coordinator-orchestrator）が利用者の代わりに各 project の登録簿を読み、実行計画を作り、利用者が 1 回承認した計画の項目にだけ autopilot を付ける形に決めた。子の todo を並べて作る前に、コマンド・記録の書式・承認つきの autopilot の付与・統括の project の設定・新しいリポジトリへの移し方を 1 本の設計の文書にまとめ、子の todo の分け方を決める。この項目では src を変えない。

## 2. 入力

- PJR-M9H2 の決定（2026-12-13、indie 承認）: ① 計画の一括承認。許す操作は読む・計画の案・承認された項目への autopilot（承認の記録への参照が必須）・起票・催促。close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリースは許さない。上限は 1 日 10 件・project ごとに同時 2 件。予約名 coordinator-orchestrator。置き場は specdojo-specdojo の prj-0000 で、新しいリポジトリへ移せる設計
- 9C2B の決定: 統括の管理の置き場は登録簿に新しい種類を足さず、統括用の project の epic・schedule（sch-milestones.yaml）・project をまたぐ todo で組む。既存の種類で表せないものが出たら、種類を足す decision を起票する
- 使える既存の仕組み: `external_projects` と project をまたぐ起票（`origin_project`・`origin_repository`）、受信箱と doctor の受信箱の行（5425）、autopilot と夜間の routine rtn-night-approved-register、epic の子の一覧 pjr-epic-items.md、dashboard、project move

## 3. 完了条件

- cli の `docs/ja/specdojo/guides/` に統括オーケストレーターの設計の文書が 1 本新しく作られ、ガイドの書き方の標準と既存のガイドの形（frontmatter・見出しの番号）に合っている。ファイル名と ID を対応結果に書いている。
- 設計の文書に次が書かれている。
  - 統括の働き（読む・計画・承認・autopilot の付与・結果を受ける）の流れと、各段で使うコマンド（既存のものと新しく足すもの）。新しく足すコマンドは名前・主なオプション・出力の形を示している。
  - 全 project の open な項目をまとめて読む方法。同じリポジトリの project と、`external_projects` の別のリポジトリの project を同じ形で読み、同じ ID の project を `origin_repository`（ERGC）の考え方で取り違えないこと。
  - 実行計画と利用者の承認の記録の書式と置き場（統括の project の中）。9C2B のとおり登録簿に新しい種類を足さずに表すか、足す必要があるならその理由。
  - 統括が autopilot を付けるときに、承認された計画への参照があること、上限（1 日 10 件・project ごとに同時 2 件）を超えないことを、どのコマンドがどう確かめて拒否するか。許さない操作（close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリース）を、どこで止めるか。
  - 予約名 `coordinator-orchestrator` の扱い（`--by` で受け付ける範囲）。
  - 統括の project `prj-0000` を specdojo-specdojo の中に置く設定の例と、新しいリポジトリへ移すときの手順（`project move`、管理する project の宣言の書き換え）。移せることを確かめる結合テストの観点。
  - 実行のされ方（夜間の routine か `exec run --register` か）と、各 project の側で有効にしておく必要のある設定。
  - 費用と起票の連鎖の深さの上限の案。
- 子の todo の分け方の案（タイトル・中身・順序と依存・難しさ）が、設計の文書と個票の対応結果に書かれている。
- 今の autopilot・routine・external_projects の実装を読んで、設計が前提にする振る舞いを確かめたことと、その根拠（ファイルと関数）が対応結果に書かれている。
- src・tests・保護された設定を変えていない。
- 親の検証（文書の検査を含む）が通る。

## 4. 作業内容

1. PJR-9C2B・PJR-M9H2 の決定と、autopilot・夜間の routine・external_projects・受信箱・dashboard の実装とガイドを読む。
2. 設計の文書を書く。
3. 子の todo の分け方の案を設計の文書と対応結果に書く。

## 5. 対応結果

成果物: cli の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`（ID `specdojo:coordinator-orchestrator-guide`、`type: guide`、`status: draft`）を新しく作った。ガイド記述標準の英語名・導入ブロック 3 つ・章番号に合わせ、prettier と markdownlint を通した。

設計の要点（詳細は設計の文書）:

- コマンドは `coordinator` の群として新しく足す。`coordinator collect`（全 project の項目の一覧、表と JSON）・`coordinator plan draft`（計画の decision を `prj-0000` に起票）・`coordinator plan approve`（人の `--by` だけで `register close`、計画の表の sha256 を close の `reason` に残す）・`coordinator grant`（計画の項目に autopilot を付ける）。実行は既存の `rtn-night-approved-register` → `orchestrator night` → `exec run --register`。
- 読み方: 統括の設定 `coordinator.manages` に、同じリポジトリの project ID と `external_projects` の別名を同じ並びで書き、どちらも Git の refs から読む。`(project_id, repository)` を鍵にし、同じ ID の別のリポジトリの project を取り違えない（ERGC）。
- 計画と承認: 計画は `prj-0000` の decision とし、新しい種類を足さない（9C2B）。承認は人による `decided` への close。
- 付与の検査: 相手の側の `register update --autopilot approved --approval-ref prj-0000:PJR-XXXX --by coordinator-orchestrator` が、参照先の decided・人の close・要約値・期限・計画に載っていること・`coordinated_by` の宣言・同時 2 件を確かめる。1 日 10 件は全 project を読む `grant` が数える。許さない操作は、予約名ごとに許す操作の表（登録簿のコマンド）、exec の `--by` で受け付けないこと、統括の agent の設定の 3 か所で止める。
- 置き場と移し方: specdojo-specdojo の設定例（`prj-0000` と `coordinated_by`）、`project move` の手順で移して `manages`・`coordinated_by`・`external_projects` を書き換える手順、結合テストの観点 6 つ。
- 上限の案: 統括の起票 1 日 10 件、`derived_from` の連鎖 2 段、計画の案の agent の起動 1 日 1 回。

子の todo の分け方の案（設計の文書の「子の todo の分け方の案」と同じ）:

| 順  | タイトル                                        | 依存 | 難しさ |
| --- | ----------------------------------------------- | ---- | ------ |
| 1   | 予約名 `coordinator-orchestrator` と許す操作    | なし | medium |
| 2   | 管理する project の宣言と `coordinator collect` | なし | hard   |
| 3   | 実行計画の decision と承認の記録                | 2    | medium |
| 4   | 承認つきの autopilot の付与                     | 1・3 | hard   |
| 5   | 統括の本文（skill）と agent の設定              | 4    | medium |
| 6   | 移せることの結合テスト                          | 2・4 | hard   |
| 7   | `prj-0000` の初期設定と routine                 | 5    | medium |
| 8   | 複数の project の dashboard                     | 2    | medium |
| 9   | 1 日分を通して確かめる                          | 6・7 | medium |

今の実装で確かめた振る舞いと根拠:

- autopilot: `src/register/update-command.ts` の `--autopilot` の検査（todo・issue だけ、`--by`・`--reason` を event に残す）。`src/register/events.ts` の `RegisterEventV1` に承認の参照の欄は無い。
- 夜間実行: `src/orchestrator/night.ts` の `selectApprovedNightItems`（approved の open の todo・issue を ID 順）と `runNightOrchestrator`（1 つの project だけ、`exec run --register --worktree --post-review --parallel`）、`addDerivedApprovalIssue`（`--by night-orchestrator` の派生の issue）。
- routine: prj-0001 の `routines/rtn-night-approved-register.yaml`（`enabled: false`、2026-11-28 から停止）と `jobs/job-night-approved-register.yaml`。
- 予約名: `src/shared/specdojo-members.ts` の `RESERVED_REGISTER_ACTORS`・`resolveRegisterActor`（予約名は操作を問わず通る）・`assertValidExecActor`（exec の `--by` でも通る）。
- project をまたぐ書き込み: `src/register/cross-project.ts` の `assertCrossProjectMutationAllowed`・`resolveCrossProjectMutationTarget`（`add --commit` だけ。別のリポジトリへの `update` は拒否）。
- external_projects: `src/register/external-project.ts` の `delegateExternalRegisterAdd`・`repositoryName`（相手の CLI へ委ね `origin_repository` を渡す）、`src/register/derivation.ts` の `externalItemIds`（相手の refs から読む）、`src/register/inbox.ts` の `registerItemOriginProjects`・`registerOriginLabelFromConfig`。
- `project move`: プロジェクト移行ガイドのとおり `--check` だけ。

src・tests・保護された設定は変えていない。

残課題:

- _UNDECIDED_: 「project ごとに同時 2 件」を、付与して終わっていない項目の数（設計の案）と夜間実行の `--parallel` のどちらで数えるか。案のままだと 1 晩に project ごとに 2 件しか流れないため、子 4 の起票時か実績を見て利用者が決める。
- _ASSUMPTION_: 計画の要約値は event の既存の `reason` に入れ、event の schema を変えない。専用の欄（`approval_ref`・`plan_digest`）が要れば decision を起票する。
- 新しいガイドを文書サイトのサイドバー（cli の `packages/docs-site/.vitepress/sidebar-config.ts`）に載せていない。設計の段の文書のため、実装の子の todo で載せるかを決める。
- prj-0001 の夜間の routine を有効にするかは、子 9 で利用者が決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-m9h2-coordinator-orchestrator|PJR-M9H2]]: 承認の預け方・許す操作・上限・予約名・置き場の決定（根拠）。
- [[prj-0001:pjr-9c2b-cross-orchestrator-coordination|PJR-9C2B]]: 統括の管理の置き場の決定（根拠）。
- [[prj-0001:pjr-frty-coordinator-orchestrator|PJR-FRTY]]: 親の epic（追跡先）。
- [[prj-0001:pjr-ergc-same-project-id-across-repos|PJR-ERGC]]・[[prj-0001:pjr-5425-orchestrator-reads-inbox|PJR-5425]]: 同じ ID の project の区別と受信箱（前提）。
- cli の `specdojo:coordinator-orchestrator-guide`: この項目の成果物（影響先）。
