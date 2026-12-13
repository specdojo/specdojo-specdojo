---
specdojo:
  id: prj-0001:pjr-4h83-coordinator-grant
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:04:47Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T13:51:59Z"
  conclusion: register update --approval-ref（event の approval_ref）、相手の側の承認・要約値・期限・計画の表・coordinated_by・状態と依存の検査、別の project・リポジトリへの委譲、coordinator grant と 1 日の上限（coordinator.limits.daily_autopilot）を作った。2 回目で、--approval-ref を持たない相手の CLI へは付与を渡さないように直した（cli feature/coordinator）
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-GZHN
    - PJR-QP49
---

# PJR-4H83 承認つきの autopilot の付与（coordinator grant）を作る

## 1. 概要

register update --approval-ref と project・リポジトリをまたぐ委譲、相手の側の承認の参照と上限の検査、coordinator grant を作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 4 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `register update` に `--approval-ref <project>:PJR-XXXX` が足され、`--by coordinator-orchestrator` の `--autopilot approved` では必須になる。参照は event に残る（event の schema に欄を足すか既存の欄に入れるかを executor が決め、理由を対応結果に書く）。
- 相手の側（項目のある project の `register update`）が、設計の文書の「付与のときの検査」のうち次を確かめ、どれかに当たらなければ記帳の前に終了コード 1 で拒否する: 参照先が `decided` で close の主体が名簿の人、要約値が一致（QP49 の関数を使う）、期限内、対象の `ref` と `repository` が計画の表にある、相手の project の設定の `coordinated_by` が参照先の project と同じ、対象が todo・issue で `open`、依存が止めていない。参照先の計画は `coordinated_by` の宣言から統括の登録簿の Git の refs を引いて読む（同じリポジトリでも別のリポジトリでも同じ形）。
- 同じリポジトリの別の project・別のリポジトリの project へ、`register update --autopilot approved --approval-ref` を委ねる入口がある（今は `add` だけが別の project へ書ける）。許すのは `coordinator-orchestrator` の `--autopilot approved|-` と `--approval-ref` だけで、ほかの `update` は今までどおり拒否する。別のリポジトリへは `register add` と同じく相手の CLI に委ね、相手の CLI が `--approval-ref` を持たなければ警告して渡さない。
- `coordinator grant --project <統括の project> --plan <計画の ID> [--dry-run]` が、計画の各項目に付与を 1 件ずつ委ね、`granted`・`skipped`・`refused` と理由を出す。上限は統括の設定 `coordinator.limits.daily_autopilot`（既定 10）を読み、その日に `coordinator-orchestrator` が付与した数（管理する全 project の event から数える）が上限に届いたら残りを `refused` にする。同時の数の上限は設けない（PJR-M9H2 の追記）。QP49 の固定値 `PLAN_DAILY_LIMIT` も同じ設定を読むように直す。
- 単体テストと結合テスト（一時の 2 つの Git リポジトリ）で、付与の成功、承認の無い計画・要約値の不一致・期限切れ・人でない close・計画に無い項目・`coordinated_by` の不一致・open でない項目・依存の止まり・11 件目の拒否、同じ ID の別のリポジトリの project を取り違えないことを確かめている。
- コマンドリファレンス（`register update --approval-ref`、`coordinator grant`）、設定リファレンス（`coordinator.limits`）、設計の文書の該当の節が直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

2 回目（2026-12-13、オーケストレーターの確認の指摘）:

- 相手の CLI が `--approval-ref` を持たないとき、`delegateExternalRegisterUpdate` は承認の参照を外して渡すのではなく、警告して付与そのものを渡さない（`grant` の出力ではその項目を `refused`、理由は相手の CLI の版）。承認の参照の無い `--autopilot approved` を `coordinator-orchestrator` の名で送り出す経路が無いことを、単体テスト（今の「warns and drops --approval-ref」のテストを置き換える）で確かめている。
- 親の検証（`npm test` を含む）が通る。

## 4. 作業内容

| No  | 作業                                                                                 | 担当 | 状態 | メモ                                                                                  |
| --- | ------------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------- |
| 1   | event に `approval_ref` の欄を足す（型・検査・schema）                               | DEV  | done | update の event だけ。`cli:src/register/events.ts`・`register-events.schema.yaml`     |
| 2   | `register update --approval-ref` と相手の側の検査を作る                              | DEV  | done | `cli:src/coordinator/approval.ts`・`cli:src/register/update-command.ts`               |
| 3   | 同じリポジトリの別の project・別のリポジトリへの付与の委譲を作る                     | DEV  | done | `cli:src/register/cross-project.ts`・`cli:src/register/external-project.ts`           |
| 4   | `coordinator grant` と `coordinator.limits.daily_autopilot` を作り、計画の上限に使う | DEV  | done | `cli:src/coordinator/grant.ts`・`cli:src/shared/coordinator-config.ts`・設定の schema |
| 5   | 単体テストと結合テスト（一時の 2 つの Git リポジトリ）を書く                         | DEV  | done | `grant.test.ts`（14 件）、`grant.integration.test.ts`（5 件）                         |
| 6   | コマンドリファレンス・設定リファレンス・設計の文書を直す                             | DEV  | done | 「21.3. coordinator grant」ほか                                                       |
| 7   | 親の検証（`npm test` を含む）                                                        | -    | open | executor は全体の `npm test` を走らせない。親の検証で確かめる                         |
| 8   | 2 回目: 古い相手の CLI へは付与を渡さず `refused` にする（テスト・文書を含む）       | DEV  | done | `cli:src/register/external-project.ts`・`grant.test.ts`・`grant.integration.test.ts`  |

## 5. 対応結果

実施内容:

- `register update --approval-ref <project>:PJR-XXXX` を足した。`--by coordinator-orchestrator` の `--autopilot approved` では必須で、`--approval-ref` は `--autopilot approved`・`--by`・`--reason`・commit の指定とだけ組み合わせられる。参照は update event の新しい欄 `approval_ref` に残す。
- event の欄の判断: 既存の `reason` に入れず、専用の欄 `approval_ref` を足した（`RegisterEventV1`・`validateRegisterEventShape`・`register-events.schema.yaml`。update の event だけに置ける）。理由は、`reason` は自由記述で人も書くため、collect の `autopilot.approval_ref` と監査が文字列の解析に頼らないようにするため。計画の要約値は今までどおり close の `reason` の先頭に置く（PJR-QP49 のまま）。
- 相手の側の検査（`checkAutopilotApproval`）を記帳の前に行い、どれかに当たれば理由をまとめて終了コード 1 で拒否する: 対象が todo・issue で `open`、依存が止めていない（`registerDependencyBlockReason`）、設定に `coordinated_by` があり参照の `<project>` がそれと同じ、参照先が計画の decision で `decided`、close の主体が統括の名簿の人、要約値が一致（QP49 の `verifyPlanDigest`）、期限内（`isPlanValid`）、統括から見た対象の `ref` と `repository` が計画の表にある。参照先の計画は `coordinated_by` の宣言から統括の登録簿の Git の refs（`existingRegisterRefs`・`readRegisterSnapshotFromRefs`。個票の本文も返すようにした）を引いて読み、同じリポジトリでも別のリポジトリでも同じ形にした。
- 委譲: `--project` で別の project を指す `update` は、`coordinator-orchestrator` の autopilot だけの更新（`--commit` 必須）に限って受け付ける（`isCoordinatorAutopilotUpdate`）。同じリポジトリなら対象の統合ブランチで記帳し、別のリポジトリなら `register add` と同じく相手の CLI に委ねる（`delegateExternalRegisterUpdate`）。参照の `<project>` は相手の `external_projects` のうち統括のリポジトリを指す別名へ書き換えて渡し、別名が無ければ止める。相手の CLI の help に `--approval-ref` が無ければ警告して渡さない。ほかの `update` は今までどおり拒否する。
- `coordinator grant --project <統括> --plan <計画の ID> [--dry-run]` を足した。計画を refs から読んで同じ検査（`checkApprovedPlan`）を行い、計画を使えなければ何も委ねずに終了コード 1。項目ごとに collect の値で先回りの検査をし、相手の project の `register update --autopilot approved --approval-ref <統括>:<計画> --by coordinator-orchestrator --commit` を同じプロセスで 1 件ずつ呼ぶ。結果は `granted`・`skipped`（すでに `approved`）・`refused` と理由の表で、`refused` があれば終了コード 2。
- 上限は統括の設定 `coordinator.limits.daily_autopilot`（既定 10、正の整数でなければ設定の読み込みで拒否）。計画の日付に `coordinator-orchestrator` が autopilot を `approved` にした event を管理する全 project の refs から数え（`countCoordinatorGrants`）、届いたら残りを `refused` にする。同時の数の上限は設けていない。QP49 の `PLAN_DAILY_LIMIT` は既定値の定数として残し、`plan draft` は同じ設定を読むように直した。
- collect の `autopilot.approval_ref` は、今の autopilot を付けた update event の `approval_ref` を出すようにした。

検証（executor）: `tsc -b --noEmit`、`eslint`（警告 3 件は `update-command.ts` の関数の行数で、もとからある種類）、`prettier`、`markdownlint-cli2`（変えた文書 3 件）、単体テスト `tests/src/register`・`tests/src/coordinator`・`tests/src/shared`（72 ファイル、1251 件）、結合テスト `tests/src/coordinator`・`tests/src/register`（18 ファイル、142 件）が通った。全体の `npm test` は親の検証で確かめる。

結合テスト（`grant.integration.test.ts`、一時の 2 つの Git リポジトリ。hub に統括と prj-0001、other に同じ ID の prj-0001。other の CLI は tsx で起動）で確かめたこと: 同じリポジトリと別のリポジトリへの付与の成功と `approval_ref` の記録（hub は `prj-0000:<計画>`、other は別名の `hub:<計画>`）、2 回目の `skipped`、承認の無い計画、`coordinated_by` の不一致、`--approval-ref` 無しの付与、期限切れ、要約値の不一致、人でない close、open でない項目、依存の止まり、同じ日の 11 件目の拒否、同じ ID の別のリポジトリの項目を取り違えないこと。

変更ファイル（cli）:

- `src/coordinator/approval.ts`（新規）・`src/coordinator/grant.ts`（新規）・`src/coordinator/collect.ts`・`src/coordinator/plan.ts`・`src/coordinator/plan-runner.ts`・`src/commands/coordinator.ts`
- `src/register/autopilot-update.ts`（新規）・`src/register/update-command.ts`・`src/register/update.ts`・`src/register/events.ts`・`src/register/cross-project.ts`・`src/register/external-project.ts`・`src/register/ref-snapshot.ts`・`src/shared/coordinator-config.ts`
- `docs/specdojo/schemas/v1/register-events.schema.yaml`・`docs/specdojo/schemas/v1/specdojo-config.schema.yaml`
- `tests/src/coordinator/grant.test.ts`（新規）・`tests/src/coordinator/grant.integration.test.ts`（新規）・`tests/src/shared/coordinator-config.test.ts`
- `docs/ja/specdojo/references/command-reference.md`・`docs/ja/specdojo/references/specdojo-config-reference.md`・`docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`

2 回目（2026-12-13、オーケストレーターの確認の指摘）の対応:

- `delegateExternalRegisterUpdate` は、相手の CLI の help に `--approval-ref` が無いとき、参照を外して渡すのをやめ、警告（相手の版と項目の ID を含む）を出して `register update` を送り出さずに終了コード 1 にした。`grant` は stderr を理由に取るため、その項目は `refused`、理由に相手の CLI の版が出る。上の「委譲」の箇条の「警告して渡さない」はこの動きに置き換わる。
- あわせて、`--autopilot approved` で `--approval-ref` が無い（空白だけを含む）委譲は、相手の CLI を起動する前に拒否するようにした（相手の側の検査は `buildUpdateMutation` の中で、委譲より後に走るため）。
- 単体テスト: 「warns and drops --approval-ref」を「warns and withholds the whole grant」に置き換え（終了コード 1、警告の文言、版と help の問い合わせのほかに `register update` を送り出していないこと）、参照の無い付与はどちらの版の相手にも送り出さないテストを足した。
- 結合テスト: other の CLI を `--approval-ref` を知らない版（0.40.0）の stub に差し替え、`grant` で hub の項目は `granted`、other の項目は版を理由に `refused`、終了コード 2、stub に update が届かず、other の event が増えないことを確かめた。
- 文書: コマンドリファレンスの `register update --approval-ref` の段落と、設計の文書の「付与のときの検査」の実装での決め事を直した。
- 検証（executor）: `tsc -b --noEmit`、`eslint`・`prettier`（変えたファイル）、`markdownlint-cli2`（変えた文書 2 件）、`tests/src/coordinator/grant.test.ts`（15 件）、`tests/src/coordinator/grant.integration.test.ts`（6 件）が通った。全体の `npm test` は親の検証で確かめる。

`CHANGELOG.md` は変えていない。区分と行の文案:

- 区分: Added（追加）
- 行の文案: `` `coordinator grant` と `register update --approval-ref` を追加した。承認済みの実行計画の各項目に、同じリポジトリの別の project や別のリポジトリの project の autopilot を `coordinator-orchestrator` の名で付け、参照を update event の `approval_ref` に残す。相手の側は承認・要約値・期限・計画の表・`coordinated_by`・項目の状態と依存を記帳の前に確かめ、1 日の上限は `coordinator.limits.daily_autopilot`（既定 10）で数える。 ``

残課題:

- 相手の側では 1 日の上限を確かめていない（自分の project の event しか読めず全体の数を数えられないため）。設計の文書の旧案「相手の側は `coordinated_by` に上限を写して小さい方を使う」は採らず、上限は統括の側（`plan draft`・`grant`）だけで止めると書き直した。相手の側にも持たせるかは 5 番の子（統括の本文と agent の設定）で決める。
- `--approval-ref` は `--batch` の項目には書けない（`--batch` と同時の指定は拒否）。統括の付与は 1 件ずつ委ねるため要らないと判断した。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
- [[specdojo:command-reference|コマンドリファレンス]]
- [[specdojo:specdojo-config-reference|設定リファレンス]]
