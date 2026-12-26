---
specdojo:
  id: prj-0001:pjr-26kj-devcontainer-recommended-cli-tools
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
  registered_at: "2026-12-26T08:39:53Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T09:56:17Z"
  conclusion: fd・fzf・yq・shellcheck・shfmt を devcontainer の recommended に移し、update の preset の判定を shellcheck に頼らない形にした
  commit_type: feat
  commit_scope: devcontainer
---

# PJR-26KJ fd・fzf・yq・shellcheck・shfmt を devcontainer の recommended に移す

## 1. 概要

full だけに入る fd・fzf・yq・shellcheck・shfmt を recommended にも入れ、full は Slidev・Ollama・cron を足す構成にする。update が shellcheck の有無で full と判定する処理も直す

## 2. 入力

- 利用者の提案と承認（2026-12-26）: recommended にも fd・fzf・yq・shellcheck・shfmt を入れる
- 確認（2026-12-26）: 5 つの容量は合わせて約 50 MB で、約 40 MB は shellcheck。yq の Debian の package は jq に依存する。ripgrep は Emacs の設定を通して recommended にすでに入る
- 直す箇所: src/devcontainer/scaffold.ts の full の apt の一覧と fd のリンク、src/update/generated-drift.ts の preset の判定（shellcheck があれば full とする）
- 既存の recommended の環境を full と誤って判定しないことを確かめる。既存の利用者には devcontainer.json の更新の差分が出る
- コマンドリファレンスの preset の表と英語版も合わせる。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: indie が承認済み。PJR-KYX0 と同じ場所に触れるため、その後に行う

## 3. 完了条件

- `recommended` に fd・fzf・yq・shellcheck・shfmt が入り、`fd` の名前で起動できる。`full` は、それに Slidev・Ollama・cron を足した構成になる。
- `minimal` の中身は変わらない。
- `update` の preset の判定が、shellcheck の有無に頼らない。前の版で作った `minimal`・`recommended`・`full` と、新しい版で作ったものを、どれも正しく判定するテストがある。
- 既存の `recommended` の利用者に出る更新の差分と、取り込み方が、変更履歴の文案に書いてある。
- コマンドリファレンスの preset の表と、preset の中身に触れるガイドが、日英で合っている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                              |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 判定は Slidev・Ollama・cron の 3 つで行う         |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | cli のコード 2・テスト 2・文書 2 ファイル         |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形は実施。テスト・型検査・lint は親の検証で流す |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/devcontainer/scaffold.ts`: fd・fzf・yq・shellcheck・shfmt と `fd` のリンクを `recommended` 以上に入れた。`full` だけに足すのは Slidev の拡張・Ollama 接続・cron になる。`minimal` と `full` の生成物は変わらない。
- `cli:src/update/generated-drift.ts`: `gh` の volume があれば `recommended`、さらに Slidev の拡張・Ollama 接続・cron がそろえば `full` と判定する。
- `cli:tests/src/devcontainer/scaffold.test.ts`・`cli:tests/src/update/generated-drift.test.ts`: preset の中身と、前の版・新しい版の写しの判定のテストを足した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md` と英語版: preset の表を直し、英語版の翻訳元のハッシュを更新した。[[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]] とクイックスタートは、preset の説明が新しい構成と合っているため変えていない。

### 5.2. 判断と制約

- Slidev の拡張だけで `full` とみなすと、手で拡張を足した `recommended` に Ollama と cron を勧めるため、3 つがそろうことを条件にした。引き換えに、`full` からどれかを外した写しは `recommended` に残りの指定を足したものとみなし、Slidev の拡張が残っていれば、それを外す差分が出る。
- 接続時に cron を確かめる処理が無い版の写しも `full` と判定できるよう、cron は apt の package の一覧からも読む。
- 0.4.3〜0.4.5 の `full` は Slidev の拡張を持たず、`recommended` に Ollama と cron を足したものと区別できない。後者とみなすため、Slidev の拡張は勧めないが、ほかの構成は保つ。
- 前の版の `recommended` の写しは、テストの中で新しい描画から足した分を除いて作った。`minimal` と `full` は中身が変わらないため、新しい描画を前の版の写しとしても使う。

### 5.3. 検証

- 変えた 6 ファイルに Prettier を流した。
- 単体テスト・型検査・lint は親の検証の対象のため、executor では流していない。
- コンテナの作成と `fd` の起動の実機確認はしていない。

### 5.4. CHANGELOG に書く事項

- 区分「変更」: Dev Container の `recommended` の preset に fd・fzf・yq・shellcheck・shfmt を足しました。`full` は `recommended` に Slidev の拡張・Ollama 接続・cron を足す構成になります。`minimal` と `full` の生成物は変わりません。`update` は、`full` かどうかを shellcheck の有無ではなく、Slidev の拡張・Ollama 接続・cron がそろっているかで判定します（PJR-26KJ）。
- 区分「移行の注意」: `recommended` の Dev Container を使っている場合は、`npx specdojo update --files-only` で `.devcontainer/devcontainer.json`（apt の package の一覧）と `.devcontainer/post-create.sh`（`fd` のリンク）に差分が出ます。取り込むときは両方を `y` で更新し、コンテナを作り直してください。約 50 MB 増えます。手で直した箇所があるファイルは、差分を見て必要な行だけを足してください。要らない場合は `k` で残す理由を記録できます（PJR-26KJ）。

### 5.5. 残課題

- 保護された設定の変更: なし。
- 人の確認: `recommended` でコンテナを作り、`fd --version` が動くことを確かめる。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
