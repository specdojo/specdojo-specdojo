---
specdojo:
  id: prj-0001:pjr-24mp-release-0232
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2026-12-30T12:56:22Z"
  due_on: null
  completed_at: "2026-12-30T14:57:10Z"
  conclusion: specdojo 0.23.2 と docs-site 0.13.3 を公開した
---

# PJR-24MP v0.23.2 を公開できる状態にし、公開の後を確かめる

## 1. 概要

非公開のリポジトリの中身を記録に残さない直しと、脆弱な Vite のまま外へ公開する起動を止める直しを 0.23.2 として出す

## 2. 入力

- 入れるもの: PJR-15HW・PJR-WSK2
- 手順は skill の prj-0001-release。送信と公開は承認を得てから進め、merge・タグ・npm の公開は indie が行う
- prj-0002 は、PJR-15HW の入った版を待って PJR-PEVV を再開する

## 3. 完了条件

- 版と変更履歴が 0.23.2（docs-site は 0.13.3）で、入れた変更と差分が合う
- 公開前の検査（`check:release`）と依存の検査、GitHub と同じ条件の検査が成功している
- パッケージの新規の導入と、0.23.1 からの更新が成功し、移行の注意が出る
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を `develop` へ取り込んである

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 版と変更履歴を書いて検査する                 | PM   | done | -    |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | done | -    |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | done | -    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | done | -    |

## 5. 対応結果

2026-12-30 の公開前の確かめ（`hotfix/0.23.2` の `f8d9ac74`）:

- 手元の `check:release` は成功（静的な検査 11 段、自動テスト 11,869 件）。`specdojo` が配る依存の警告は 0 件。
- GitHub の検査（Linux・macOS・Windows）はすべて成功。GitHub と同じ条件の検査は、この結果で確かめたことにし、手元の複製では流していない。
- 組み立てたパッケージで、新規の導入と起票、0.23.1 からの更新（移行の注意の表示、手直ししたファイルの保持）を確かめた。WSL では試していない。
- 更新の修正要否: 配布ファイルと `@specdojo/update` は変わっていないため、直しは要らない。`private` を 0.23.1 が知らない項目としてエラーにすることを確かめ、移行の注意に書いた。
- `docs-site` の lock に、`es-toolkit`（high）と `minimatch`（moderate）の警告がある。利用者が新しく入れると修正済みの版が入るため、公開は止めず、公開の後に上げる。

2026-12-30 の公開の後の確かめ:

- 利用者が PR #19 の merge・公開・npm の承認を行い、`specdojo` 0.23.2 と `@specdojo/docs-site` 0.13.3 が公開された。
- npm の版で、導入・起票・公開元の証明と、脆弱な Vite のまま外へ公開する起動が止まることを確かめた。
- `main` を `develop` に取り込み、承認を得て GitHub へ送った（先端 `5951f571`）。中身は公開した版と同じ。
- `develop` の GitHub の検査は、Linux と Windows が成功した。macOS の 2 件は GitHub 側の混雑で始まらず、打ち切られた。同じ中身の検査は、公開前に macOS でも成功している。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
