---
specdojo:
  id: prj-0001:pjr-4h83-coordinator-grant
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:04:47Z"
  due_on: "2026-12-24"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
