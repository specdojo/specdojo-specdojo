---
specdojo:
  id: prj-0001:pjr-n7jh-count-broken-references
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
  registered_at: "2027-01-02T02:25:51Z"
  completed_at: "2027-01-02T03:57:41Z"
  conclusion: 指す先の無い文書の参照を全件数える `index broken-refs` を作った。今の参照切れは 189 件
  derived_from:
    - PJR-R1YT
---

# PJR-N7JH 文書の参照切れを全件数えるコマンドを作る

## 1. 概要

指す先のない文書の参照を、プロダクト文書とプロジェクト文書の全件で数えて示す。SAC-INT-05 をリリースの前に判定できるようにする

## 2. 入力

- 要件: nfr-integrity の nfr-int-005 と、受入条件 SAC-INT-05。trash/ と実行の記録の中の参照は除く
- 今の限界: index replace は文書 1 件ごとにしか示さず、表の中の区切りを \| と書いた参照を、実在しても未解決と示す
- nfr と sac の文の直しは別の項目が行う

## 3. 完了条件

- 読み取りだけのコマンドで、対象の全文書の `[[id]]`・`[[id|表示名]]` の参照と、Frontmatter の文書 ID の参照を調べ、指す先のないものを、文書・行・ID と総件数で示す。JSON でも出せる。
- 表の中で区切りを `\|` と書いた参照、ほかの project・プロダクトの文書への参照、コードの囲みの中の例示を、誤って参照切れに数えない。テストで確かめている。
- `trash/` と実行の記録の中の参照は数えない。0 件なら終了コード 0、1 件以上なら 1 を返す。
- 置き場所（既存のコマンド群のどこに足すか）と名前を、既存のコマンドの分け方に合わせて決め、理由を対応結果に書いてある。
- この環境の cli のプロダクト文書と prj-0001 の文書で数えた件数と、参照切れの一覧（多ければ文書ごとの件数）が対応結果にある。見つかった参照切れは直していない。
- コマンドリファレンス（日本語・英語）と `CHANGELOG.md` の未公開の節に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ                                               |
| --- | ---------------- | ---- | ---- | -------------------------------------------------- |
| 1   | コマンドを作る   | DEV  | done | `index broken-refs` を足し、テスト 12 件で確かめた |
| 2   | 今の文書で数える | DEV  | done | 189 件（80 文書）。一覧は対応結果に記載            |

## 5. 対応結果

読み取りだけのコマンド `specdojo index broken-refs [--project <id>] [--json]` を作った。本体は `cli:src/docs/broken-refs.ts`、テストは `cli:tests/src/docs/broken-refs.test.ts`。コマンドリファレンス（日本語・英語）と `CHANGELOG.md` の未公開の節にも書いた。

同梱の文書の ID を集める関数は、`catalog` のコマンドと共用する。`src/docs` から `src/catalog` を読めないため、`cli:src/docs/bundled-doc-ids.ts` へ動きを変えずに移した。

### 5.1. 置き場所と名前

- `index` に置いた。`index` は文書の ID と参照の解決を扱い、ID を引く規則も `index lookup` と同じものを使うため。`catalog validate` はカタログの成果物の `based_on` だけを、`trace` は仕様とコードの対応を扱うため、合わない。
- 名前は、問題のある文書を一覧にする `index stale-translations` に合わせて `broken-refs` とした。ただし、リリースの判定に使うため、`--strict` なしで 1 件以上なら終了コード 1 を返す。
- 読み取りだけなので、agent の環境で通すコマンドの一覧（`cli:src/shared/agent-role.ts`）にも足した。

### 5.2. 数えた件数

2027-01-02 に、この作業の worktree の prj-0001 の文書と `cli`・`vscode` のプロダクト文書で数えた。2,739 文書の 20,410 参照のうち、参照切れは 189 件（80 文書）。確かめられない参照と、読めない文書は 0 件。見つかった参照切れは直していない。

| 理由           | 件数 | 文書数 | 内容                                                                    |
| -------------- | ---- | ------ | ----------------------------------------------------------------------- |
| `wrong-prefix` | 151  | 58     | プロダクト文書の ID に `prj-0001:` を付けている。修飾を外せば文書はある |
| `not-found`    | 38   | 23     | ID がどこにも無い                                                       |

`not-found` の 38 件のうち 15 件は実行の記録を指す。少なくとも PJR-TF6F の記録は、閉じた項目の記録をツリーから外した commit `664b3cbd01` で無くなっている。7 件は、記法の説明の `[[id]]` をコードの囲みの外に書いたもの。

文書ごとの件数は次のとおり。個票は項目 ID で示す。

- `wrong-prefix`（プロダクト文書 10 件）: `cdsd-execution` 7、`stsd-task-execution` 2、`stsd-deliverable` 1
- `wrong-prefix`（schedule 6 件）: `sch-track-business-specs-kata` 4、`sch-strategy-business-specs-kata` 2
- `wrong-prefix`（個票 135 件）: PJR-7HJC 10、PJR-EPYS 9、PJR-NRTZ 9、PJR-H90H 6、PJR-V681 6、PJR-PEJQ 5、PJR-ZFFZ 5、PJR-99NS 4、PJR-GQN3 4、PJR-H18K 4、PJR-JWGN 4、PJR-Y29X 4、PJR-05QS 3、PJR-5Q7R 3、PJR-AD33 3、PJR-BC45 3、PJR-KV58 3、PJR-PZ6H 3、PJR-PZBP 3、PJR-644H 2、PJR-66PP 2、PJR-6QTK 2、PJR-97KE 2、PJR-AVCB 2、PJR-BCAQ 2、PJR-GDMB 2、PJR-RVTB 2、PJR-RXVC 2、PJR-T01P 2。次は 1 件ずつ: PJR-0X0S、PJR-3TMC、PJR-3W9E、PJR-41B4、PJR-68Y6、PJR-733J、PJR-8TQJ、PJR-A7CR、PJR-BA37、PJR-CD9K、PJR-D5RS、PJR-GDQC、PJR-K0QZ、PJR-MJC2、PJR-PRYZ、PJR-PV38、PJR-PYCY、PJR-SJQC、PJR-T6P6、PJR-V0FQ、PJR-VEHX、PJR-X1RW、PJR-YQF1、PJR-ZA91
- `not-found`（プロダクト文書 5 件）: `bps-derived-document-wide`、`bps-planning-catalog-strategy-update`、`bps-register-response`、`bps-register-resume-audit`、`ifx-cmd-ai-provider-cli` が 1 件ずつ
- `not-found`（個票 33 件）: PJR-0130 4、PJR-0132 3、PJR-0148 3、PJR-0151 3、PJR-8QA1 3、PJR-0146 2、PJR-BNK5 2、PJR-EPYS 2、PJR-HCGS 2。次は 1 件ずつ: PJR-0119、PJR-03EC、PJR-5GN9、PJR-A3VV、PJR-APTB、PJR-GX9D、PJR-H95R、PJR-QHKA、PJR-SZCR

`cli` のリポジトリだけで流すと、プロダクト文書 182 件の 3,459 参照のうち 15 件（8 文書）で、上のプロダクト文書の件数と一致する。

prj-0001 の件数は、executor の権限では開発版の CLI をこのリポジトリで直接起動できないため、コマンドと同じ関数を一時的なテストから呼んで測った。`cli` の件数はコマンドで測った。

### 5.3. 数え方で決めたこと

- `generated/` は元の文書の写し、登録簿の `events/` は後から直さない記録なので、どちらも調べない。`events/` を含めると、件数は 27 件ほど増える。
- 参照先が `trash/` にあるものは、文書が実在するため参照切れに数えない。
- 手元に文書が無い別の project への参照は、件数に入れず別に示す。`repos` のリポジトリが無いときは、数え漏れになるため止まる。
- `[[id#見出し]]` は文書の有無だけを見る。

### 5.4. 残ること

- _ASSUMPTION_: `wrong-prefix` は参照切れに数えた。`index lookup` で引けず、ID の標準でもプロダクト文書に project を付けないため。一方、文書サイトは、プロジェクトの文書からの古い参照に限り、修飾を外してプロダクト文書へつなぐ。数えないなら、残りは 38 件になる。決める人: `PO`、決める時機: PJR-1TGZ で SAC-INT-05 の判定の文を直すとき。
- SAC-INT-05 は今の文書では不合格になる。参照切れの直しは、別の項目で行う。
- 実行の記録をツリーから外すと、それを指す参照が切れる。記録を外すときの参照の扱いを、別の項目で決める。
- `index replace` が表の中の `\|` を未解決と示す問題は、この項目の範囲の外なので直していない。
- 文書サイトは `[[id#見出し]]` をリンクにしない。`clis-exec-commands` などがこの書き方を使っている。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 統合先でビルドし、`index broken-refs --project prj-0001 --json` を流した。2,740 文書・20,485 参照のうち 189 件（`wrong-prefix` 151、`not-found` 38）で、終了コードは 1、所要は 38 秒。38 件の一覧を読み、表の区切り・コードの中の例示による誤りが無いことを見た（説明の `[[id]]` を囲まずに書いた文書は、数えられて正しい）。
- 表の区切り・コードの囲み・`trash/`・ほかの project・実行の記録・終了コードの処理を 1 つずつ外すと、どれもテストが落ちた。
- 残ること: 151 件を参照切れに数えるかは indie に聞く。189 件の直しは別の項目にする。

## 6. 関連ドキュメント

- 要件: [[nfr-integrity]]
- 受入条件: [[sac-integrity]]
- 起票の元の決定: [[prj-0001:pjr-r1yt-mandatory-acceptance-gaps]]
- 要件と受入条件の文の直し: [[prj-0001:pjr-1tgz-align-integrity-acceptance]]
- コマンドの説明: [[specdojo:command-reference-deliverables]]
