---
specdojo:
  id: prj-0001:pjr-f74r-sync-notice-output-locale
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-26T07:10:07Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T08:41:53Z"
  conclusion: 同期の時間切れと認証の失敗の案内を、output_locale の言語で出すようにした
  derived_from:
    - PJR-N6Q2
  commit_type: fix
  commit_scope: sync
---

# PJR-F74R 同期の時間切れと認証の失敗の案内を、output_locale の言語で出す

## 1. 概要

専用ブランチの同期で出る案内の英語の文が実装に直に書かれているため、設定した言語で出すようにする

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.10

## 3. 完了条件

- 専用ブランチの同期で出る、時間の上限と認証の失敗の案内が、`output_locale` の言語（日本語・英語）で出る。設定が読めないときの扱いを決め、理由を書いてある。
- 案内の中身（原因・直し方・設定の名前）は日英で同じで、Git 自身の出力は訳さずに残る。
- 同じ場所に、ほかに実装へ直に書かれた英語の案内があれば直すか、見送る理由を書いてある。
- 日英それぞれの案内を確かめるテストがある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                        |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 案内の文は `cli:src/shared/git-network.ts` にあり、同期の全操作がここを通る |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 復旧の案内も同じ言語にした                                                  |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストと lint は親の検証で確かめる                                    |

## 5. 対応結果

### 5.1. 実施内容

- 時間の上限と認証の失敗の案内を、共通の文の表（`cli:src/shared/messages/ja.ts`・`en.ts`）へ移し、`output_locale` の言語で出すようにした。英語の文は変えていない。
- 記帳の同期が失敗したときの復旧の案内（`cli:src/shared/register-branch.ts`）も同じ表へ移した。原因の案内のすぐ後に続けて出るため、片方だけ日本語にすると 1 つのエラーに 2 つの言語が混ざる。
- Git 自身の出力は訳さず、案内の後にそのまま残る。時間切れで例外を投げる経路（`fetch`・`ls-remote` など）は、これまでどおり案内だけを出す。
- `output_locale` の説明（設定リファレンスの日英）に、この案内を足した。

### 5.2. 設定が読めないときの扱い

言語は、同期先を決めるときに読んだ設定から取り、同期先の情報（`RegisterBranchTarget` の `locale`）に持たせた。

- `output_locale` が無いときは、ほかの出力と同じ既定の日本語にする。
- 設定が読めないか値が正しくないときは、これまでどおり同期を始める前に設定のエラーで止まる。同期の有無もリモートも同じ設定で決まり、設定なしでは通信に進まないため、案内の側に代わりの言語は設けていない。
- 案内を出すときに読み直す方法は採らなかった。専用の worktree で動く `git` では、その worktree にある古い設定を読むおそれがある。

### 5.3. 見送った英語の案内

- `register branch-push`・`branch-refresh` の画面の表示とエラー、`register-branch.ts`・`register-merge.ts` のほかのエラー、routine の lease のエラー。通信の失敗に限らないコマンド全体の表示で、数が多く、この項目の範囲を超える。このため、`Register push failed:` のような英語の前置きの後に日本語の案内が続くことがある。設定リファレンスには、`branch-push`・`branch-refresh` のそのほかの表示が英語のままであることを書いた。
- `fatal: could not run git`。`git` を起動できないときに Git の出力の形に合わせて出す行のため、訳さない。

### 5.4. 検証

- 日英の案内と、Git の出力が残ることを確かめるテストを `git-network.integration.test.ts` に、設定の `output_locale` から復旧の案内までを通すテストを `push-sync-unattended.integration.test.ts` に足した。
- 英語の文を見ていた既存のテストは、既定の日本語の文に合わせた。
- 変えた範囲のテストと Prettier は通った。型検査・ESLint・全件のテストと lint は親の検証で確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: 修正
- 文案: 専用ブランチの同期が時間の上限や認証の失敗で止まったときの案内と、記帳の同期に失敗したときの復旧の案内を、`output_locale` の言語で出すようにしました。これまでは設定によらず英語でした（PJR-F74R）。

### 5.6. 保護された設定の変更

なし。

## 6. 関連ドキュメント

- [[prj-0001:pjr-n6q2-release-review-0210|PJR-N6Q2]]: 起票の元になったレビュー
- [[prj-0001:pjr-aptb-sync-fetch-noninteractive-auth|PJR-APTB]]・[[prj-0001:pjr-9s0t-sync-write-noninteractive-auth|PJR-9S0T]]: 案内を足した項目
- [[specdojo:specdojo-config-reference|SpecDojo 設定リファレンス]]: `output_locale` で切り替わる範囲
