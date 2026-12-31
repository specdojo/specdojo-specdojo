---
specdojo:
  id: prj-0001:pjr-ac8a-release-0233
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2026-12-31T05:50:22Z"
  completed_at: "2026-12-31T10:15:44Z"
  conclusion: 0.23.3 を公開し、npm の版・公開元の証明・コード解析の警告 0 件を確かめ、develop に取り込んだ
---

# PJR-AC8A v0.23.3 を公開できる状態にし、公開の後を確かめる

## 1. 概要

Dev Container のポートの重なりとアタッチのときの失敗の直し、attach の起動 script の追加を 0.23.3 として出す

## 2. 入力

- 入れるもの: PJR-8QAG・PJR-988X・PJR-ZKH1・PJR-MCVQ・PJR-M9PX
- 手順は skill の prj-0001-release。送信と公開は承認を得てから進め、merge・タグ・npm の公開は indie が行う

## 3. 完了条件

- 版と変更履歴が 0.23.3 で、入れた変更と差分が合う
- 公開前の検査（`check:release`）と依存の検査、GitHub の検査が成功している
- パッケージの新規の導入と、0.23.2 からの更新が成功している
- 更新の修正要否の判断と理由が、対応結果に書いてある
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を `develop` へ取り込んである

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 版と変更履歴を書いて検査する                 | PM   | done | -    |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | done | -    |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | done | -    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | done | -    |

## 5. 対応結果

2026-12-31 の公開前の確かめ（`hotfix/0.23.3` の `feae0de8`）:

- 手元の `check:release` は成功（自動テスト 11,891 件）。`specdojo` が配る依存の警告は 0 件。
- 組み立てたパッケージで、新規の導入（Dev Container つき）と起票、0.23.2 からの更新を確かめた。更新の計画に移行の注意が出て、手直ししたファイルは上書きされない。`config scaffold --provider claude` を流し直すと、attach の起動 script 2 つだけが足される。WSL では試していない。
- 更新の修正要否: 直しは要らない。配布ファイルで変わったのは Dev Container の雛形だけで、生成済みの環境は手で直す。直す手順とリビルドが要ることを、移行の注意とガイドに書いた。設定の項目・記録の形・`@specdojo/update` は変わっていない。
- `docs-site` は lock だけが変わったため、版を上げない。
- 集めた項目: PJR-ZKH1・PJR-MCVQ・PJR-M9PX。PJR-8QAG は内部の書き方の変更、PJR-988X は開発用の lock の変更で、利用者に影響しないため変更履歴に書かない。
- GitHub の検査は、送信の後に確かめる。

- 2026-12-31 に承認を得て `hotfix/0.23.3` を送信した。GitHub の検査（Linux・Windows・macOS、`ci` と `Onboarding`）はすべて成功した。公開の手順の `--dry-run` も通った。merge・タグ・npm の公開は利用者が行う。

2026-12-31 の公開の後の確かめ:

- 利用者が PR #20 の merge・公開・npm の承認を行い、`specdojo` 0.23.3 が公開された（`latest`）。公開元の証明があり、`main` の検査と文書サイトの公開も成功した。
- npm の版で、新規の導入・Dev Container の生成・起票を確かめた。
- コード解析の警告が閉じたかは、権限が無く読めなかった。利用者が画面で確かめる。

- コード解析: 利用者が 2026-12-31 に GitHub の画面を見て、開いている警告が 0 件になったことを確かめた。
- `main`（0.23.3）を、手元の `specdojo-cli` の `develop` に取り込んだ（`64e2487d`）。全件のテストは 12,068 件合格。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
