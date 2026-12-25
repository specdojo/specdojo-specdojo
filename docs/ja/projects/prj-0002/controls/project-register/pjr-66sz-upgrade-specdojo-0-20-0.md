---
specdojo:
  id: prj-0002:pjr-66sz-upgrade-specdojo-0-20-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-24T13:04:33Z"
  due_on: "2026-12-31"
---

# PJR-66SZ prj-0002 の specdojo を 0.20.0 に上げる

## 1. 概要

prj-0002 が使う specdojo は 0.19.1 である。0.20.0 の移行の注意を確かめて版を上げ、配布の写しの差分を取り込む

## 2. 入力

- 2026-12-24 の時点で package.json は specdojo ^0.19.1・@specdojo/docs-lint ^0.7.2。npm の最新は specdojo 0.20.0 で、変更履歴は docs-lint を 0.9.0 としている

## 3. 完了条件

- prj-0002 のリポジトリの `specdojo` が 0.20.0、`@specdojo/docs-lint` が 0.9.0 になり、`npx specdojo --version` が 0.20.0 を示す。
- 0.20.0 の変更履歴の「移行の注意」を 1 件ずつ、prj-0002 に当たるかを確かめ、結果と対応を個票の対応結果に書く。
- `npx specdojo update --files-only` の差分を利用者に示し、承認を得たものだけを取り込む。prj-0002 で手を入れたファイルを黙って上書きしない。
- 言語の設定（`output_locale`・`kata_locale`）は足さず、日本語のままにする。
- `npx specdojo doctor`・`npx specdojo exec validate --project prj-0002`・`npm run lint:md` が、更新の前と比べて新しいエラーを出さない。
- `package.json` は executor が変えられないため、orchestrator が `feature/prj-0002/<topic>` で直し、利用者の承認を得て commit する。

## 4. 作業内容

| No  | 作業                                 | 担当                  | 状態 | メモ                               |
| --- | ------------------------------------ | --------------------- | ---- | ---------------------------------- |
| 1   | 移行の注意と配布の写しの差分を調べる | specdojo-orchestrator | done | 移行の注意 12 件と差分 25 件を確認 |
| 2   | 版を上げ、承認を得た写しを取り込む   | specdojo-orchestrator | open | -                                  |
| 3   | 検査を流して確かめる                 | specdojo-orchestrator | open | -                                  |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
