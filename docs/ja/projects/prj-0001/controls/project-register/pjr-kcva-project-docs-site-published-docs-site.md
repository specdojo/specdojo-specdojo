---
specdojo:
  id: prj-0001:pjr-kcva-project-docs-site-published-docs-site
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-11T11:52:29Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-12T06:37:15Z"
  conclusion: projects.specdojo.org を npm の公開版 @specdojo/docs-site 0.11.0 で組み立てるよう切り替えた
  derived_from:
    - PJR-56GF
  commit_type: ci
---

# PJR-KCVA projects.specdojo.org の組み立てを公開版の docs-site へ切り替える

## 1. 概要

@specdojo/docs-site の次の版（SPECDOJO_DOCS_SCOPE を持つ版）の公開の後、publish-project-docs.yml の組み立てを cli の develop の docs-site（案 B）から公開版へ切り替える

## 2. 入力

- 手順は opr-docs-site-publishing の「docs-site の版の切り替え（案 B から公開版へ）」に従う
- 前提: @specdojo/docs-site の次の版が npm に公開されている（今の公開版 0.10.1 は `SPECDOJO_DOCS_SCOPE` を持たない）
- workflow と package.json は保護された設定。反映はオーケストレーターが利用者の承認のもとで行う

## 3. 完了条件

- specdojo-specdojo の `package.json` の devDependencies に `@specdojo/docs-site` の `^0.11.0` があり、lockfile が合っている。
- `.github/workflows/publish-project-docs.yml` から「Install the docs-site of specdojo-cli (develop)」の段が無くなり、組み立ての行が `npx --no-install specdojo-docs-site build .` になっている。D2 の導入は隣の specdojo-cli の `.devcontainer/install-d2.sh` のまま。先頭の案 B の注記を、公開版で組み立てる旨に直している。
- 利用者の承認を得て push した後、workflow を手動で実行して成功し、cli:opr-docs-site-publishing の「公開した後の確かめ」の 1〜3 が通る。未解決の wikilink の件数が切り替えの前の回と同じである。

## 4. 作業内容

| No  | 作業                                    | 担当                  | 状態 | メモ                                                          |
| --- | --------------------------------------- | --------------------- | ---- | ------------------------------------------------------------- |
| 1   | 依存の更新と workflow の切り替え        | specdojo-orchestrator | done | ec47eb53、develop へ a367d69b                                 |
| 2   | push の後の組み立てと公開した後の確かめ | specdojo-orchestrator | done | run 48941914861 が成功、未解決の wikilink は前の回と同じ 3 件 |

## 5. 対応結果

projects.specdojo.org の組み立てを、npm の公開版 `@specdojo/docs-site` 0.11.0 へ切り替えた（2026-12-12、オーケストレーター）。

- `package.json` の devDependencies に `@specdojo/docs-site` の `^0.11.0` を足し、`specdojo` を `^0.16.0` へ上げて lockfile を更新した（`ec47eb53`）。
- `.github/workflows/publish-project-docs.yml` から「Install the docs-site of specdojo-cli (develop)」の段を消し、組み立ての行を `npx --no-install specdojo-docs-site build .` にした。D2 の導入は隣の specdojo-cli の `.devcontainer/install-d2.sh` のまま。先頭の案 B の注記を直した。
- develop へ `a367d69b` で取り込み、indie の承認のもと `aa0faf1d..51651fc6` を guarded-push で送った。push で動いた run 48941914861 の build と deploy が成功した（2,004 ページ、組み立て 1 分 19 秒、最大常駐 4.2 GB）。
- 公開した後の確かめ: 未解決の wikilink は前の回（run 48920065416）と同じ 3 件で、中身も一致した。`/ja/specdojo/` と `/ja/product/` は 404、prj-0001・prj-0002 の入口は 200、報告の区画の一覧のページが出て、SpecDojo の文書への wikilink は docs.specdojo.org を指している。
- 開発用の依存を含めた `npm audit` には vitepress の vite の high が 1 件ある。`--omit=dev` は 0 件で、このリポジトリに audit の関門は無い。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
