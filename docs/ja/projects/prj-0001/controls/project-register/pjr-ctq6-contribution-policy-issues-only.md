---
specdojo:
  id: prj-0001:pjr-ctq6-contribution-policy-issues-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-18T23:18:08Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-18T23:18:46Z"
  conclusion: issue だけを受け、PR は今は受けない。README・CONTRIBUTING・PR テンプレートに書き、GitHub で PR を collaborator に限る。
---

# PJR-CTQ6 外からの貢献は issue だけを受け、Pull Request は今は受けない

## 1. 背景

SpecDojo が配るものは agent への指示（本文・skill・hook・権限の設定）で、外からの変更は確かめる負担が大きい。提案は issue で受け、実装は登録簿で行う。

## 2. 入力

- 2026-12-19 indie: README で issue と PR を歓迎すると出しているが、agent がコーディングする今、知らない人からの PR は受けるか迷う。
- GitHub は 2026-02 に、PR を開ける人を collaborator に限る設定と、PR を止める設定を足した（<https://github.blog/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/>）。

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

外からの貢献は issue だけを受け、Pull Request は今は受けない（indie、2026-12-19）。

- issue は今までどおり歓迎する（困りごと・再現の手順・要望。失敗する最小の例や直し方の案は issue に書いてもらう）。
- README（日英）・CONTRIBUTING・PR のテンプレートに方針と理由を書く。
- GitHub の設定で、PR を開ける人を collaborator に限る（indie が行う）。
- 後から「小さな修正は受ける」に緩めることはできる。

## 5. 採択理由

- 配るものは利用者のリポジトリで agent の動きを決める指示で、一文の変更で秘密の読み取りや push をさせられる。外からの変更を確かめる負担が大きい（保護された設定と同じ理由）。
- agent で作った PR は量が多く、中身の確かさが見えない。issue を登録簿で流す方が完了条件と確かめの記録が残る。
- 外からのコードを入れなければ、出どころの確かめが要らない。

## 6. 承認

| 項目     | 内容                                                      |
| -------- | --------------------------------------------------------- |
| 決定者   | indie                                                     |
| 決定日   | 2026-12-19                                                |
| 承認方式 | commit                                                    |
| 証跡     | オーケストレーターとの対話での indie の承認（2026-12-19） |

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 影響範囲   | 公開リポジトリ 5 つ（specdojo-cli・specdojo-vscode・specdojo-specdojo・specdojo-lp・specdojo）。非公開の specdojo-starters-specdojo・specdojo-assets は外から PR を開けないため対象外 |
| 必要な対応 | 2026-12-19 に indie が 5 つのリポジトリで PR を collaborator に限った。API の `pull_request_creation_policy` が 5 つとも `collaborators_only`、issue は有効のままであることを確かめた |
| 追跡先     | -                                                                                                                                                                                     |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
