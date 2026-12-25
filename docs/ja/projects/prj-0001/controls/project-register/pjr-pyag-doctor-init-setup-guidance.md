---
specdojo:
  id: prj-0001:pjr-pyag-doctor-init-setup-guidance
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T23:52:32Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T00:13:32Z"
  conclusion: doctor は不足があるとき環境の準備ガイドを案内し、init は Dev Container でホストの tmux を求めないようにした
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `doctor` の判定は変えず、報告の最後の行と `init` が案内する引数だけを直すことにした    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | テストを先に足し、落ちることを確かめてから直した。コマンドリファレンスを日英で合わせた |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 関係する単体テストと整形は通過。型検査・ESLint・全件のテストは親の検証で確かめる       |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/doctor/doctor.ts`: `[NG]` が 1 つでもあるとき、報告の最後の行で環境の準備ガイドの URL を案内する。URL は `docsSiteUrl` で作り、設定の `output_locale` に合わせる。文は `cli:src/shared/messages/` の日英に足した。
- `cli:src/init/environment.ts`: Dev Container の構成では、tmux の有無によらず `npx specdojo doctor --devcontainer` を案内する。手元で tmux を使う構成は `--tmux` のままである。
- `cli:docs/ja/specdojo/references/command-reference-setup.md` と英語版の `doctor` の節に、最後の行の案内を足した。環境の準備ガイドと常時稼働ホストでの開発ガイドは、すでに `--devcontainer` だけを案内しているため変えていない。
- `doctor --devcontainer --tmux` の判定と終了コードは変えていない。`doctor` に機械可読の出力は無い。

### 5.2. 確かめたこと

- テストを先に直した時点では、`doctor.test.ts` の 2 件（日英の案内）、`environment.test.ts` の 1 件、`init.test.ts` の 1 件が落ちた。直した後は、3 ファイルの 83 件がすべて通った。
- `[NG]` が無いときと `[!!]` だけのときの出力が変わらないことは、出力の全文を比べるテストで確かめた。このテストは直す前から通っている。
- `index stale-translations` は、467 件のうち古いもの 0 件だった。
- 開発版の `doctor --tmux --devcontainer` を Linux のコンテナの中で流し、`[NG]` が無いときに案内が出ないことを確かめた。`[NG]` のある実行はテストだけで確かめた。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
  - 文案: `specdojo doctor` は、必須の前提が足りない（`[NG]` がある）とき、最後の行で環境の準備ガイドの URL を設定の言語に合わせて案内します。判定と終了コードは変わりません（PJR-PYAG）。
- 区分: 修正
  - 文案: `specdojo init` が tmux 込みの Dev Container の構成で、ホストには要らない tmux まで確かめる `npx specdojo doctor --devcontainer --tmux` を案内していたのを、`npx specdojo doctor --devcontainer` に直しました（PJR-PYAG）。

### 5.4. 申し送り

- Dev Container CLI が無いとき、`--devcontainer --tmux` では `[NG]`、`--devcontainer` だけでは `[!!]` になる。このため `init` の案内どおりに流すと、ホストの tmux 用スクリプトに要る CLI の不足は警告で出る。警告の案内の文に、スクリプトで起動するときに要ることが書いてある。
- 案内する URL は、文書サイトに環境の準備ガイドを公開するまで開けない。この変更を npm で出す前に、サイトを公開する。
- 保護された設定の変更は無い。
- `docs:build` は、統合の後にオーケストレーターが確かめる。

## 6. 関連ドキュメント

- 案内する文書: [[specdojo:environment-setup-guide]]
