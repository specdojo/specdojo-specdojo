---
specdojo:
  id: prj-0001:pjr-pyag-doctor-init-setup-guidance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T23:52:32Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-X6J1
  commit_type: fix
  commit_scope: init
---

# PJR-PYAG doctor と init の案内を、環境の準備ガイドと tmux の実際の置き場に合わせる

## 1. 概要

必須の道具が足りないときに環境の準備ガイドを案内し、tmux をコンテナの中で動かす Dev Container で、要らないホストの tmux の確かめを案内しないようにする

## 2. 入力

- PJR-X6J1 の対応結果の申し送りにある 2 点（`src/doctor/doctor.ts` の案内、`src/init/environment.ts` の `doctorFlags`）を直す
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- `npx specdojo doctor` に `[NG]` があるとき、最後に環境の準備ガイドの URL を 1 行で案内する。URL は設定の言語（日英）に合い、既にある URL の作り方（`docsSiteUrl` など）を使う。`[NG]` が無いときと、`[!!]` だけのときの出力は変わらない。
- `init` が作った、tmux をコンテナの中で動かす Dev Container の構成では、ホストで流す確かめとして `--tmux` の付かない `npx specdojo doctor --devcontainer` を案内する。手元（macOS・WSL・Linux）で tmux を使う構成の案内は変わらない。
- `doctor --devcontainer --tmux` 自体の判定は変えない。
- 機械可読の出力（`--format json` などがあれば）の形と、終了コードは変わらない。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある文書を日英とも合わせ、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。保護された設定の変更が要るときは、書き換えずに案を書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 案内する文書: [[specdojo:environment-setup-guide]]
