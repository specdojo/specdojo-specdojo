---
specdojo:
  id: prj-0001:pjr-0jc2-existing-repo-stale-setup-notice
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2027-01-01T03:11:41Z"
---

# PJR-0JC2 以前に導入したリポジトリで、.gitattributes の不足と古い orch:* の script が知らされない

## 1. 課題内容

`config init` が作る `.gitattributes` が無いことも、`package.json` の `orch:*` が古い形のままなことも、`doctor` と `update --files-only` は知らせない。版を上げ続けてきたリポジトリを Windows で clone すると、改行が CRLF になって検査で止まり、codex・antigravity のオーケストレーターに指示が渡らない。

## 2. 入力

- 利用側（coderdojo-lessons-specdojo。0.4.0 で導入し、0.23.4 まで版を上げた）で、手当ての前の commit を clone し、0.23.4 の `doctor` と `update --files-only` を流した。`.gitattributes` が無いことと、`$(cat …)` を含む `orch:codex`・`orch:sol`・`orch:luna`・`orch:agy`・`orch:agy-neon` が残っていることは、どちらの出力にも出なかった（2027-01-01）。
- `.gitattributes` は 0.12.0（PJR-4RG8）から `init` と `config init` が作る。無いまま `core.autocrlf=true` で clone すると、追跡しているファイルのうち 488 件（別の製品リポジトリでは 48 件）が CRLF になり、`prettier --check` が失敗した。`config init` が作る `.gitattributes` を足すと、どちらも 0 件になった。
- `orch:*` の直し方は、0.20.0（PJR-GPHK）の CHANGELOG とオーケストレーター運用ガイドに書いてある。一方、`config scaffold --provider codex` は古い script を `Skipped (script already exists)` と示すだけで、形が古いことには触れない。
- 同じ原因の例がもう 1 つある。今の雛形の `orch:opus` などには `--settings .specdojo/claude/settings.orchestrator.json` が付くが、利用側の古い script には無く、これも知らされなかった。
- Linux で Windows の Git の設定を再現して確かめた結果で、Windows の実機では確かめていない。
- 直し方の候補は、`doctor` で不足と古い形を知らせる、`update --files-only` の比較に `.gitattributes` と `orch:*` を含める、移行のお知らせを出す、の 3 つ。利用者が手直しした script を上書きしないことが要る。どれを採るかは本家で決める。
- 仕分け（2027-01-01、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 前から使っているリポジトリが不足に気づけないため、doctor で知らせる（0.23.5）

## 3. 影響範囲

| 観点         | 影響                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| スコープ     | doctor                                                                                     |
| スケジュール | パッチ 0.23.5 に入れる                                                                     |
| コスト       | なし                                                                                       |
| 品質         | 改行の違いで検査が落ちることと、オーケストレーターに指示が渡らないことに、利用者が気づける |
| 関係者       | 版を上げながら使い続けている利用者                                                         |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
