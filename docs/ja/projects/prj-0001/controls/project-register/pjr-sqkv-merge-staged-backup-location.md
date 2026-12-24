---
specdojo:
  id: prj-0001:pjr-sqkv-merge-staged-backup-location
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T13:19:36Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-JQYA
  commit_type: fix
  commit_scope: exec
---

# PJR-SQKV 統合の途中で落ちたとき、stage の控えの場所と戻し方を示して止まる

## 1. 概要

利用者が stage していた内容の控えが OS の一時ディレクトリにしか無く、統合の途中で落ちると場所が分からない

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-JQYA No 10 の案 1: 控えを Git の共通ディレクトリの下に置き、次の統合の前に残りを見つけて、場所と戻し方を示して止める

## 3. 完了条件

- 統合の前に取る、利用者が stage していた内容の控え（`cli:src/exec/merge-staged-changes.ts`）を、OS の一時ディレクトリではなく、Git の共通ディレクトリの下に置く。正常に戻し終えたら控えを消す。
- 途中で落ちて控えが残っているとき、次の統合は始める前に止まり、控えの場所と、利用者が手で戻す手順を示す。自動では戻さない。その間に利用者が index を変えていると混ざるおそれがあるためである。
- 落ちた run の控えと、今動いている別の run の控えを取り違えない。並んで動く run や linked worktree で誤って止まらないことをテストで確かめている。
- 戻し方の案内に、root に途中の merge が残っている場合の見分け方と扱いが含まれる。示すコマンドに、変更を捨てるもの（`git reset --hard` など）を含めない。
- 利用者が何も stage していないときは、今までと同じ動きをする。
- 案内の文は日本語と英語の両方があり、運用の文書の、統合で止まったときの説明に載っている。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-jqya-audit-rest-guard]] の No 10 の案 1
