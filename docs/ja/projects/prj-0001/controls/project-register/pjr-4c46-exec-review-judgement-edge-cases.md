---
specdojo:
  id: prj-0001:pjr-4c46-exec-review-judgement-edge-cases
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T15:24:27Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-26T16:19:31Z"
  conclusion: schedule に無い review、確定判断の読み取り、統合済みの判定の、当てはまりすぎる 3 か所を直した
  derived_from:
    - PJR-CMAN
---

# PJR-4C46 review の判定と統合済みの判定の、当てはまりすぎる 3 か所を直す

## 1. 概要

schedule に無い review の incomplete、確定判断の前方一致、fast-forward した統合先での統合済みの誤判定を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- schedule に無い review の plan を `exec run --plan` で流し、verdict が `incomplete` のとき、後ろに人の確定が無いことを理由に blocked にしない。schedule にあるタスクの扱いは変えない。schedule が読めないときは今までどおり止める。選んだ判断の理由をコードに書いてある。
- 確定用の result の確定判断は、雛形の語（承認・差し戻し、approve・send back とその活用）だけを読み取る。「差し戻し不要、承認」のように後ろへ打ち消しや別の判断が続く文を差し戻しと読まない。「差戻し」の表記も差し戻しと読む。読めない語のときの扱いは今までの流れのままにし、案内を示す。
- `productWasIntegrated` は、exec ブランチで作った commit が統合先に入ったときだけ統合済みと判定する。作成時の統合先の先端だけが first-parent から外れた場合（統合先を取り込んだ別ブランチの fast-forward）に統合済みとしない。一時のリポジトリで再現するテストがある。PJR-AC7B の直した動きは保つ。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

- （2 回目の直し）確定判断が「差し戻し: 根拠が無い」「差し戻し。理由は…」「差し戻し、根拠を足す」「send back: missing evidence」のように、差し戻しの語の後ろに区切りの記号（句点・読点・コロン・ダッシュなど）と理由が続く形のとき、差し戻しと読んで完了を止める。1 回目の直しで、前の版では止まっていたこの形が、警告だけで完了するようになったため。
- （2 回目の直し）「差し戻し不要、承認」と、「差し戻し: なし」「差し戻し: 不要。承認」のように理由の先頭が打ち消しか別の判断の形は、差し戻しと読まない。承認の語の後ろに文が続く場合の扱いは変えない。上の例をすべてテストで固定し、レビューガイドと human finalize の標準の説明（日英）と対応結果を合わせる。1 回目のほかの直しは変えない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                      |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 3 か所とも指摘のとおりだった                                              |
| 2   | 直してテストを足す                   | DEV  | done | 文書 2 件も日英で直した                                                   |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 関係するテストが成功した。全件のテスト・型検査・lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- schedule に無い review: `readLaterHumanFinalizeTaskIds`（`cli:src/exec/finalize-gate.ts`）が、schedule に無い task には「答えなし」を返し、`incomplete` でも blocked にしない。schedule の置き場が無いとき・YAML が壊れているときは、今までどおり止める。
- 確定判断: 雛形の語とその活用だけを読み取る。「差戻し」も読む。語の後ろの括弧書き（「承認（留保付き）」など）は補足として許す。差し戻しは、区切りの記号と理由が続く形（「差し戻し: 根拠が無い」など）も読む。理由の先頭が打ち消しか承認の形（「差し戻し: 不要。承認」など）は読まない（2 回目の直し）。読めない語のときは `exec complete` が警告を出し、今までどおり完了を記録する。
- 統合済みの判定: `productWasIntegrated`（`cli:src/exec/repo-integration.ts`）は、exec branch の reflog のうち、その branch で作った commit だけを見る。作成・reset・fast-forward で指しただけの先端は数えない。
- 文書: [[specdojo:review-guide|レビューガイド]] と [[specdojo:exec-human-finalize-standard|human finalize 実行標準]] を日英で直し、翻訳元のハッシュを更新した。2 回目の直しで変えたのは標準だけである。レビューガイドは確定判断の語の読み取りを説明しておらず、食い違いが無い。

### 5.2. 検証

- `cli:tests/src/exec/product-was-integrated.integration.test.ts` を新設し、統合先を取り込んだ別ブランチへの fast-forward を一時のリポジトリで再現した。
- `exec run --plan` の経路は `cli:tests/src/exec/kata-review-stage.integration.test.ts` で、schedule が読める場合と壊れている場合を確かめた。
- 1 回目の直しでは、関係する 7 ファイルの 111 件が成功した。PJR-AC7B の統合テスト 2 ファイルを含む。
- 2 回目の直しでは、完了条件の例をすべて `cli:tests/src/exec/finalize-gate.test.ts` で固定し、「差し戻し: 根拠が無い」で `exec complete` が止まることを `cli:tests/src/exec/complete-finalize-gate.test.ts` に足した。この 2 ファイルの 91 件が成功した。

### 5.3. 判断の理由

- schedule に無い review を止めない: 後ろに確定のタスクが付くことがなく、案内の「claim を release」もできないため。未充足は result に残り、流した人が判断できる。
- 括弧書きを許す: 既存の result に「承認（留保付き）」があるため。括弧の全体が「不要」や別の判断のときは読めない語とする。「差し戻し（根拠の記載なし）」のような理由は差し戻しと読む。
- 差し戻しだけ、区切りの記号に続く理由を許す: 読み落とすと差し戻した対象の完了が記録されるため。承認の後ろに文が続く場合は、今までどおり読めない語とする。
- 理由の打ち消しは、先頭の節の全体で判定する: 「不要な章が残る」「承認者が未記入」「no evidence」「No. 3 is unmet」は理由であり、差し戻しと読む。打ち消しか迷う文は、完了を止める側に倒す。
- 「差し戻し: 承認、検証の記録が無い」のように、理由が「承認」だけの節で始まると読めない語になる。「差し戻し、承認」と区別できないため。このときは警告が出る。
- 自分の commit が統合先の first-parent にあっても統合済みとする: exec branch へ fast-forward された場合も、作業は統合先に入っているため。

### 5.4. 残課題

- 統合段の記録に使う `productMergeState` は、同じ fast-forward の後に、変更の無いプロダクトを `merged` と記録しうる。その記録がある run は `--resume-from executor` で断られる。統合と trace の動きに関わるため、この項目では変えていない。別の項目での対応を判断する。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 文案: schedule に無い review の plan を `exec run --plan` で流し、verdict が `incomplete` のとき、後ろに人の確定が無いことを理由に blocked にしていた不具合を直した。
- 文案: 確定用の result の確定判断を前方一致で読み、「差し戻し不要、承認」を差し戻しと扱っていた不具合を直した。雛形の語だけを読み取り、「差戻し」と、区切りの記号の後ろに理由が続く「差し戻し: 根拠が無い」も差し戻しと読む。読み取れない語のときは `exec complete` が警告を出す。
- 文案: プロダクトの統合先が、統合先を取り込んだ別ブランチへ fast-forward された後、`--resume-from executor` が何も統合していない run を統合済みとして断る不具合を直した。

### 5.6. 保護された設定の変更

- なし

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-cman-unreleased-code-review]]
- 統合済みの判定を足した項目: [[prj-0001:pjr-ac7b-resume-executor-unchanged-repos]]
