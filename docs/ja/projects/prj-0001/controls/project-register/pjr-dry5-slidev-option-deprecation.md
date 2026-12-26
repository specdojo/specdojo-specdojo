---
specdojo:
  id: prj-0001:pjr-dry5-slidev-option-deprecation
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
  registered_at: "2026-12-26T13:16:45Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T14:18:59Z"
  conclusion: Slidev を full から外し、--slidev に非推奨の案内を出し、入れ方を型の活用ガイドに書いた
  derived_from:
    - PJR-V0CG
  commit_type: feat
  commit_scope: init
---

# PJR-DRY5 Slidev を full から外し、--slidev を非推奨にしてガイドの手順に移す

## 1. 概要

full の構成から Slidev を外し、--slidev に非推奨の案内を出し、入れ方を型の活用ガイドに書く

## 2. 入力

- indie の決定（2026-12-26、PJR-V0CG）: 案 B。非推奨の間は --slidev の動きを変えない
- PJR-26KJ で、update は Slidev の拡張・Ollama・cron の 3 つがそろうと full と判定する形になった。この判定の見直しが要る
- PJR-KYX0 で、--slidev が足した依存を package-lock.json にも足す動きが入った。これは残す

## 3. 完了条件

- `full` の preset を選んでも、Slidev の依存・設定・エディターの拡張が入らない。`full` は `recommended` に Ollama 接続と cron を足した構成になり、画面の説明とコマンドリファレンスの表が合っている。
- `--slidev` は今までどおり動き、付けたときに、非推奨であることと、代わりの手順がどのガイドにあるかを表示する。廃止する版は「その後の版」とだけ書き、番号を決めない。
- 型（kata）の活用ガイドに、スライドを使う人が自分で入れる手順（依存、整形と検査の設定、エディターの拡張）がある。書いた手順の設定は、今 `--slidev` が作るものと同じ結果になる。
- 導入済みの環境の設定は変えない。前の版の `full`（Slidev あり）の環境を `update` が正しく判定し、Slidev を黙って外す差分を勧めない。新しい `full` の環境も正しく判定する。どちらもテストがある。
- 移行の注意の文案に、`full` を選んで Slidev を使っていた人がすることと、使っていない人が外したいときの方法を書いてある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                   |
| --- | ---------------------------------------- | ---- | ---- | ------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめる           | DEV  | done | `init` の既定・`full` の拡張・`update` の判定の 3 か所 |
| 2   | preset・案内・判定・ガイドを直す（日英） | DEV  | done | cli のコード 10・テスト 6・文書 8 ファイル             |
| 3   | 検証し、対応結果にまとめる               | DEV  | done | 整形は実施。テスト・型検査・lint は親の検証で流す      |

## 5. 対応結果

### 5.1. 実施内容

- `full` の preset: `init` は `full` を選んでも Slidev の依存と設定を足さず、Dev Container の `full` は拡張 `antfu.slidev` を足さない。`full` は `recommended` に Ollama 接続と cron を足した構成になった。
- `--slidev` の案内: `init` と `config scaffold` で使うと、非推奨であることと、型の活用ガイドの「Slidev を自分で入れる」の URL を標準エラーに出す（`--dry-run` でも出す）。作る依存・設定と、`package-lock.json` に足す動きは変えていない。
- `update` の判定: `gh` の volume に加えて Ollama 接続と cron がそろえば `full` とする。Slidev の拡張は判定に使わず、写しにあれば残す。
- 型の活用ガイド（日英）: 依存、Prettier と markdownlint の設定、エディターの拡張を自分で入れる手順と、外す手順を足した。手順の設定が `--slidev` の作るものと同じことを、日英のガイドから設定を読み取るテストで確かめる。
- コマンドリファレンス・常時稼働ホスト運用ガイド・クイックスタート（日英）: preset の表と `--slidev` の説明を合わせ、英語版の翻訳元のハッシュを更新した。

### 5.2. 判断と制約

- Slidev の拡張は、前の版の `full` が足したものか利用者が足したものかを見分けず、どの preset の写しでも残す。どちらの場合も、外す差分を勧めないためである。外した後に、足し直す差分も出ない。
- Ollama と cron を個別に足した `recommended` は、新しい `full` と生成物が同じため、`full` と判定する。
- 対話の `init` の Slidev の質問は残し、「非推奨」と示して既定を「いいえ」にした。質問を消すと、非推奨の間の動きが変わるためである。
- `--slidev` は、これまでも拡張を足していない（足していたのは `full`）。そのため `full` と `--slidev` を合わせても拡張は入らず、ガイドの手順 5 で足す。
- `devcontainer scaffold --preset full --force` で作り直すと、`devcontainer.json` の Slidev の拡張は消える。利用者が明示した作り直しのため動きは変えず、移行の注意の文案に書いた。

### 5.3. 検証

- 変えた cli の 24 ファイルに Prettier を流した。
- 更新する前の英訳 4 件のハッシュが、変更前の日本語版と一致していた（ほかの訳し漏れを隠していない）ことを確かめた。
- 単体テスト・結合テスト・型検査・lint は親の検証の対象のため、executor では流していない。
- ガイドの手順での Slidev の導入とビルド、コンテナの作成の実機確認はしていない。

### 5.4. CHANGELOG に書く事項

- 区分「変更」: Dev Container の `full` の preset から Slidev を外しました。`full` は `recommended` に Ollama 接続と cron を足す構成になります。`init` で `full` を選んでも、Slidev の依存・設定・VS Code の拡張は入りません。`update` は、Ollama 接続と cron がそろっているかで `full` を判定し、導入済みの Slidev の拡張を外す差分は出しません（PJR-DRY5）。
- 区分「非推奨」: `init` と `config scaffold` の `--slidev` を非推奨にしました。この版では今までどおり動き、代わりの手順の場所を表示します。その後の版で廃止します。スライドを使う場合は、型の活用ガイドの「Slidev を自分で入れる」に従ってください（PJR-DRY5）。
- 区分「移行の注意」: `full` を選んで Slidev を使っている場合、導入済みの環境ですることはありません。新しく `full` で作る環境と、`devcontainer scaffold --preset full --force` で作り直した環境には Slidev が入らないため、型の活用ガイドの「Slidev を自分で入れる」で足してください（PJR-DRY5）。
- 区分「移行の注意」: `full` で入った Slidev を使っておらず、外したい場合は、`npm uninstall @slidev/cli prettier-plugin-slidev` を実行し、`.prettierrc`・`.markdownlint-cli2.yaml` の Slidev 用の override、`.markdownlintignore` の `*-slidev-*` の行、`.devcontainer/devcontainer.json` と `.vscode/extensions.json` の `antfu.slidev` を消して、コンテナを作り直してください。残しても動作に影響はありません（PJR-DRY5）。
- 既にある記載の直し: 同じ未公開の版の PJR-26KJ の「変更」の項目にある「`full` は `recommended` に Slidev の拡張・Ollama 接続・cron を足す構成になります。`minimal` と `full` の生成物は変わりません」を、「`minimal` の生成物は変わりません」に直す。`full` の構成は、上の PJR-DRY5 の項目に書く。

### 5.5. 残課題

- 保護された設定の変更: なし。
- `--slidev` と対話の質問の廃止は、その後の版で別に起票する（PJR-V0CG の実施追跡のとおり）。
- 人の確認: 新しい `full` でコンテナを作り、`npm ci` が通ることと、ガイドの手順で Slidev のビルドが動くことを確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-v0cg-retire-slidev-option]]
- [[prj-0001:pjr-26kj-devcontainer-recommended-cli-tools]]
- [[specdojo:kata-guide|型の活用ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
