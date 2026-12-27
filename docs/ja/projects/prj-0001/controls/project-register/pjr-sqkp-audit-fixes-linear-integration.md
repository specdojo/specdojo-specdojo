---
specdojo:
  id: prj-0001:pjr-sqkp-audit-fixes-linear-integration
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T07:03:04Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T08:05:04Z"
  conclusion: 監査の指摘 7 件（F1〜F6、A-1〜A-3）を直し、未統合の branch が偽の行で消えないようにした
  commit_type: fix
---

# PJR-SQKP 監査で見つかった、統合の判定と commit の本文の問題を直す

## 1. 概要

公開前の監査（PJR-N12P・PJR-Y2X5）で見つかった、1 件の commit での統合・commit の本文・題名の問題を、0.22.0 の公開の前に直す。

## 2. 入力

- 監査の報告: PJR-N12P の対応結果（F1〜F6）と PJR-Y2X5 の対応結果（A-1〜A-3）。再現の手順がある
- 対象の変更は未公開（0.22.0 に入る）。PJR-797D・PJR-CRMQ・PJR-5VSS

## 3. 完了条件

- 統合済みの判定が偽装されない（N12P の F1、Y2X5 の A-1）。`Integrated-Exec-Commit:` は、統合の commit の本文の最後の段落にある runner の行だけを、行の全体の一致で読む。その commit の `Refs:` が branch の項目と合うことも確かめる。`Register-Event:` を持つ記帳の commit は候補にしない。executor の要約・待ちの理由・折り返しの後の行に同じ形を書いても、未統合の worktree と branch が消えないことを、監査の再現をテストにして固定する。schedule のタスクの統合の判定が今までどおり働くことも確かめる。
- 本文と要約から、runner が書く行（`Refs:`・`Register-Event:`・`Integrated-Exec-Commit:`・`Folded-Exec-Commits:`・`Transition:`・`Status:`・`Reason:`・`Executor:`・`Reporter:` など）が作れない（F4・A-2）。折り返しの後にも除くか、予約語の前で折り返さない。1 か所の関数にまとめる。普通の文の途中にある語は壊さない。
- `pre-merge-commit` hook が、統合した後の作業ツリーを見る（F2）。実行できる hook があるときは、1 件の統合を使わず今までの merge commit の形にする案を基本に、決めて理由を書く。hook の無いリポジトリの動きは変えない。`core.hooksPath` と lefthook で hook の入口だけがあり `pre-merge-commit` の設定が無い場合に、不要に merge commit へ戻らないかも調べる。
- 退避の直後に落ちて executor から再開しても、対応結果が消えない（F3）。衝突したときは今の個票を上書きせず、両方を残して場所を示す。
- 統合の直前に統合先が進んだとき、新しい先端で作り直す（F5）。回数に上限を置く。
- `commit.gpgSign` が有効な環境では、統合の commit に署名する（F6）。署名に失敗したときは、統合先を変えずに理由を示して止まる。
- executor が書いた題名を `commit-msg` hook が拒んだとき、run を止めずに項目の題名で 1 度だけやり直し、理由を記録に残す（A-3）。項目の題名でも拒まれたら、今までどおり止まる。指示には、そのリポジトリの直近の題名の書き出し（大文字・小文字）に合わせることを足す。
- 監査の再現は、cli の worktree に残る一時のファイルでなく、監査の個票の説明から作り直す。監査の指摘ごとに、直した場所とテストを対応結果の表にする。
- 保護された設定（`templates/` の権限の設定・指示文・skill を含む）・変更履歴のファイル・文書の `status` は変えない。変更履歴に書く事項は、対応結果の小節に書く。直しで変わる「移行の注意」の文案も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                            |
| --- | ------------------------------------ | ---- | ---- | ----------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 監査の 2 つの個票の説明と cli の `src` を読んだ |
| 2   | 直してテストを足す                   | DEV  | done | 再現は個票の説明から作り直した                  |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 全件のテストと lint は親の検証で確かめる        |

## 5. 対応結果

### 5.1. 結論

監査の指摘 F1〜F6 と A-1〜A-3 をすべて直し、指摘ごとにテストを足した。hook の無いリポジトリでは、これまでどおり 1 件の commit で統合する。実行できる `pre-merge-commit` hook があるリポジトリでは、merge commit の形（畳んだ 1 件と merge commit の 2 件）になる。

### 5.2. 指摘ごとの直しとテスト

場所とテストは cli のリポジトリにある。テストのパスは `tests/src/` を省いた。

| 指摘    | 直したこと                                                                                                                | 場所                                                                          | テスト                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| F1・A-1 | 最後の段落で末尾の `Refs:` の直前にある行だけを全体の一致で読み、`Refs:` の項目と branch を照合する。記帳の commit は除く | `src/exec/worktree-ops-merge.ts` の `provesLinearIntegration`                 | `exec/worktree-linear-integration-audit.integration.test.ts`                                                  |
| F2      | 中身のある hook があれば merge commit にする                                                                              | `src/exec/pre-merge-commit-hook.ts`                                           | `exec/pre-merge-commit-hook.test.ts` と F1 と同じファイル                                                     |
| F3      | executor の再開の前に退避を個票へ戻す。進んだ個票とは 3 方向で合わせ、衝突したら両方を残して場所を示す                    | `src/exec/run/register-sync.ts`・`register-resume.ts`・`register-finalize.ts` | `exec/ticket-response-recovery.integration.test.ts`・`exec/register-resume-register-sync.integration.test.ts` |
| F4・A-2 | 本文と要約を 1 つの関数に通し、runner の行を作れなくする                                                                  | `src/register/commit-message.ts` の `freeTextBodyLines`                       | `register/commit-message.test.ts` と F1 と同じファイル                                                        |
| F5      | 統合先が進んでいたら新しい先端で作り直す。最初を含めて 3 回まで                                                           | `src/exec/worktree-ops-merge.ts` の `mergeWorktreeIntoCurrent`                | F1 と同じファイル                                                                                             |
| F6      | `commit.gpgSign` が有効なら署名する。失敗したら統合先を変えずに止まる                                                     | `src/exec/integration-commit.ts`                                              | F1 と同じファイル（署名の道具は偽物）                                                                         |
| A-3     | `commit-msg` hook が題名を拒んだら項目の題名で 1 度だけやり直し、理由を残す。指示に題名の書き出しの合わせ方を足した       | `src/exec/repo-integration.ts`・`src/exec/product-commit-subject.ts`          | `exec/commit-subject-fallback.test.ts`・`exec/product-commit-subject.test.ts`                                 |

既存のテストのうち、`exec/worktree-linear-integration.integration.test.ts` と `exec/register-pipeline-e2e-runs.integration.test.ts` は、hook が拒んだときの期待を merge commit の形に合わせた。前者は、`Refs:` も branch の項目に合わせた。題名の指示と skill の決まりの対を確かめる `tests/templates/commit-message-skill.test.ts` には、足した指示の対を 1 行足した。

### 5.3. 決めたことと理由

- **hook があるときは merge commit にする**: hook は作業ツリーのファイルを読むことが多く、Git の merge に任せれば、hook が見る index と作業ツリーが統合後の内容になる。一時の worktree で hook を流す案は、`node_modules` などが無く hook が動かないため採らなかった。
- **入口だけの hook は無いものとみなす**: lefthook と husky の入口のファイルは、設定に `pre-merge-commit` が無ければ何も流さない。入口の形を見分けて設定を調べ、定義が無ければ 1 件の commit のままにする。設定が見つからない・別のファイルを取り込んでいるなど、確かめられないときは merge commit にする。`core.hooksPath` は Git に場所を聞いて従う。この判定は、入口のファイルと同じ形の文を置いたテストで確かめた。実物の lefthook・husky は動かしていない。
- **`Refs:` が branch の項目と合わない統合は merge commit にする**: 後から統合済みと判定できない commit を作らないため。
- **機械が読む行は落とし、見出しの行は箇条書きにする**: `Refs:`・`Register-Event:`・`Integrated-Exec-Commit:`・`Folded-Exec-Commits:` は落とす。`Transition:`・`Status:`・`Reason:`・`Executor:`・`Reporter:` は普通の文でも使うため、行頭に箇条書きの記号を付けて内容を残す。文の途中の語は変えず、続きの行がこれらの語で始まる位置では折り返さない。
- **題名の拒否は `commit-msg` hook だけを流し直して見分ける**: ほかの hook の失敗では、題名を替えてやり直さない。項目の題名も拒まれるときは、commit をやり直さずに止まる。

schedule のタスクの統合は、これまでどおり祖先関係で判定する。同じ形の行を書いても判定が変わらないことを、テストで確かめた。

### 5.4. 直した文書

日英を同じ内容に直し、英語版の翻訳元のハッシュを更新した。

- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]: 判定の条件、署名、作り直し、hook があるときの形
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: 題名のやり直し、本文から除く行
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 要点から除く行、退避した対応結果の扱い

### 5.5. 変更履歴に書く事項

変更履歴のファイルは変えていない。次の文案は、公開の作業で写す。

「移行の注意」の「`exec run --register --worktree` の統合が、merge commit でない 1 件の commit になります」の項は、次の文に差し替える。

- `exec run --register --worktree` の統合が、merge commit でない 1 件の commit になります。`HEAD^2` を exec ブランチとみなす手順は、本文の最後の段落にある `Integrated-Exec-Commit:` の行を読むように直してください。実行できる `pre-merge-commit` hook があるリポジトリと、Git が 2.38 より前の環境では、今までの 2 件の形になります。1 件の commit には `commit-msg` hook が流れません（PJR-797D・PJR-SQKP）。

「移行の注意」に足す項:

- 同じリポジトリを使う環境は、この版にそろえてください。0.21.0 以前の版は `Integrated-Exec-Commit:` の行を読まないため、1 件の commit で統合した run の再開と `exec worktree prune` は、この版で行います（PJR-SQKP）。
- `commit.gpgSign` を有効にしている環境では、1 件の統合の commit にも署名します。端末の無い実行では、署名の道具を入力なしで使えるようにしてください。署名できないと、統合先を変えずに止まります（PJR-SQKP）。

「変更」に足す項:

- executor が書いた commit の題名を `commit-msg` hook が拒んだときは、項目の題名で 1 度だけやり直し、理由を `integrate.log` に残します（PJR-SQKP）。
- 統合の直前に統合先が進んだときは、新しい先端の上で commit を作り直します（PJR-SQKP）。
- 対応結果を退避した直後に実行が落ちても、executor からの再開で前の対応結果を個票へ戻します。合わせられないときは、両方を残して場所を示します（PJR-SQKP）。

統合の判定の直し（F1）と本文の行の直し（F4）は、未公開の変更の中の不具合なので、独立した項は要らない。

### 5.6. 検証

- 変えた範囲のテスト: `tests/src/register` と、`tests/src/exec` のうち register・worktree・リポジトリの統合に関わるもの 1,893 件が通った。整形の後に、足したテストと `tests/packages/docs-lint` など 403 件を流し直して通った。どれも一時のリポジトリで動く。
- `index stale-translations --strict`: 469 件のうち古い翻訳は 0 件。
- 型検査と整形: 指摘なし。
- 全件のテストと lint は、親の検証で確かめる。

### 5.7. 残課題

- grade の worktree が作る commit（`cli:src/exec/grade-worktree.ts`）は、`commit.gpgSign` が有効でも署名しない。監査の指摘の外なので変えていない。
- 監査の A-4〜A-8 は、この項目の対象の外である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-n12p-audit-0220-changes]]: 監査の指摘 F1〜F6
- [[prj-0001:pjr-y2x5-audit-0220-messages]]: 監査の指摘 A-1〜A-3
- [[prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation]]: 1 件の commit での統合
- [[prj-0001:pjr-crmq-register-sync-merge-consolidation]]: 登録簿の取り込みの整理
- [[prj-0001:pjr-5vss-product-commit-subject-from-change]]: executor が書く題名
