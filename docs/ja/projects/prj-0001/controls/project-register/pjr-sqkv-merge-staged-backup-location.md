---
specdojo:
  id: prj-0001:pjr-sqkv-merge-staged-backup-location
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
  registered_at: "2026-12-24T13:19:36Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T20:59:03Z"
  conclusion: stage の控えを Git の共通ディレクトリの下に置き、残っていれば統合を始める前に止まって場所と戻し方を示す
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                   |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 控えを使う統合は 3 か所（プロジェクト・プロダクト・grade の worktree） |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 再現するテストを先に足した                                             |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 許可されなかった検査は「申し送り」に書いた                             |

## 5. 対応結果

### 5.1. 実施内容

- 置き場: 控えを `<Git の共通ディレクトリ>/specdojo/merge-staged/<作業ツリーごとの名前>/<ID>/staged.patch` に置く。戻し終えたら消す。何も stage していないときは何も作らない。
- 止まる所: `exec worktree merge` と runner の統合、プロダクトの統合、grade の worktree の統合は、ほかの検査より先に控えの残りを見る。残っていれば、index もブランチも変えずに止まる。複数リポジトリの事前検査でも同じ案内を出し、どのリポジトリも統合しない。
- 取り違えの防止: 控えのフォルダーは既存のロックと同じ形で、持ち主と heartbeat を持つ。持ち主が動いている控えと、別の作業ツリーの控えでは止まらない。別のホストやコンテナの控えは heartbeat だけで判断する。
- 案内: 途中の merge の見分け方（`MERGE_HEAD`）、merge の終え方（`git merge --continue`）、控えの確かめ方と戻し方を日英で示す。変更を捨てるコマンドは示さない。`git merge --abort` も、落ちた後の変更を失うことがあるため示さない。
- 記録: register の `block_reason` は通常 200 字で切られるため、この案内は切らずに残す。途中の merge が残ると wait の commit が失敗しうるため、案内は先に標準エラーにも出す。
- 統合の後に控えを戻せなかったときも、同じ案内を出す。
- 控えは Git に直接書かせる形に変えた。以前は UTF-8 として読み書きしており、ほかの文字コードの内容が壊れうるためである。

主な変更は `cli:src/exec/merge-staged-changes.ts` にあり、呼び出し側は `cli:src/exec/worktree-ops-merge.ts`・`cli:src/exec/repo-integration.ts`・`cli:src/exec/grade-worktree.ts`・`cli:src/exec/run/register-finalize.ts`、文は `cli:src/exec/messages/` の日英の表である。文書は [[specdojo:exec-worktree-guide|exec worktree運用ガイド]] に「stage の控えが残って止まった場合」を足し、[[specdojo:exec-operation-guide|exec運用ガイド]] から参照した。英語版も訳し、`translated_from` を更新した。

### 5.2. テスト

- 子プロセスで統合を始め、途中で SIGKILL する再現テストを、呼び出し側に 4 件先に足した。直す前は 4 件とも落ちた。merge の前に落ちた場合は、控えに気づかずに統合が進んだ。merge の途中で落ちた場合は、途中の merge があることだけを示し、控えの場所は出なかった。直した後は 4 件とも通った。
- 案内の手順どおりに戻すと元の index に戻り、統合を続けられることも、同じテストで確かめた。
- `cli:tests/src/exec/merge-staged-changes.integration.test.ts` で、動いている run、別のホスト、linked worktree、控えの作りかけ、戻せない場合を確かめた。register の実行を通すテストで、案内の全文が残ることも確かめた。
- `tests/src/exec` と `tests/src/grade` は、3,438 件が通り、3 件が skip だった。

### 5.3. CHANGELOG に書く事項

- 修正: 統合の途中で runner が落ちると、利用者が stage していた内容の控えの場所が分からなくなる問題。控えを Git の共通ディレクトリの下に置き、残っているときは次の統合を始める前に止まって、控えの場所と戻し方を示す。

### 5.4. 申し送り

- `index stale-translations` は sandbox で許可されず、流していない。変えた 2 文書は、`source_hash` が今の日本語版の SHA-256 と一致することを確かめた。全体が 0 件であることは、オーケストレーターが確かめる。
- 以前の版が OS の一時ディレクトリに残した控え（`specdojo-merge-index-*`）は、見つける対象にしていない。
- git が merge の結果を index に書いてから `MERGE_HEAD` を作るまでの間に落ちると、途中の merge は残っていないと案内される。この場合は手順の `git diff --cached` に見覚えのない変更が出る。コードからの推定で、再現はしていない。
- 作業用の `tmp/pjr-sqkv/edit.py`（未使用）は、削除が許可されず残っている。commit の対象には入らない。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-jqya-audit-rest-after-0200]] の No 10 の案 1
