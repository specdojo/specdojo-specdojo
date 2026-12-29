---
specdojo:
  id: prj-0001:pjr-g5km-security-requirements-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:24Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-29T00:47:52Z"
  conclusion: セキュリティの要件 18 件と、守らない範囲・脅威・主体ごとの権限を nfr-security-safety に書き、入口の nfr-index を作った。満たせていない 2 件は例外に残した。
  derived_from:
    - PJR-K34B
---

# PJR-G5KM セキュリティの要件を nfr-index と nfr-security-safety に書く

## 1. 概要

守るもの・脅威・主体ごとの権限・合否の基準・守らない範囲を要件として定め、仕様と設計の元にする

## 2. 入力

- 受け持ちの分担・守りの 4 種類・対応の基準は PJR-K34B の決定と、PJR-C1BV の対応結果
- 今の守りの説明は `cli:docs/ja/specdojo/guides/exec-config-guide.md` の「agent 権限とプロンプトインジェクション対策」、`cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md` の `scp-SEC-001`・`scp-SEC-002`・`scp-GIT-004`
- 作成の決まりは `nfr-index-rulebook` と `nfr-security-safety-rulebook`。カタログの項目は `dct-non-functional-requirements` にある
- 許可した `npm test` などは agent の書いたコードを動かすため、許可の設定だけでは作業ツリーの外の読み書きと通信を防げない。この前提を脅威に入れる
- ほかの非機能要件 7 分冊は、まだ書かれていない。`nfr-index` では未作成と分かるように示し、中身を創作しない

## 3. 完了条件

- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md` と `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md` があり、それぞれの rulebook の構成に合う。`status` は `draft`
- 守るもの、想定する脅威、対象の境界、主体（利用者・オーケストレーター・executor・reporter・runner・外部の文書）ごとの許す操作と許さない操作が表で分かる
- PJR-K34B の受け持ちの分担と「SpecDojo が守らない範囲」が、読む人に誤解なく書いてある。許可の設定があれば安全と読める文が無い
- 要件は、守りの 4 種類（SpecDojo 自身の経路・次の agent の権限・統合の内容・記録）に対応し、件数などの基準で合否を判定できる。「agent の書いたコードを、確かめる前に広い権限で動かさない」を要件に含む
- 今の実装で満たせていない要件は、満たせていないと分かるように例外か未決事項に書く。代替統制と期限は、決まっていなければ未決のまま示す
- 残る弱点は種類と対策までにとどめ、未修正の穴の再現の手順を書かない
- 保護された設定と `CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                                                                                     |
| --- | ---------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の守りの説明と決定を読み、要件に整理する                 | ARC  | done | PJR-K34B・PJR-C1BV、exec 設定ガイドの守りの章、横断ルールの `scp-SEC-001`・`scp-SEC-002`・`scp-GIT-004` を読んだ。ソースは読んでいない   |
| 2   | 2 つの文書を書く                                           | ARC  | done | `cli:docs/ja/product/060-non-functional-requirements/` に `nfr-index.md` と `nfr-security-safety.md` を新しく作った。`status` は `draft` |
| 3   | 満たせていない要件と、利用者が決めることを対応結果に挙げる | ARC  | done | 対応結果の「満たせていない要件」「利用者に決めてもらうこと」                                                                             |

## 5. 対応結果

specdojo-cli に `nfr-index` と `nfr-security-safety` を新しく書いた。変えたファイルは、この 2 つと本個票だけである。保護された設定と `CHANGELOG.md` は変えていない。検査は流さず、2 つの文書を Prettier で整形しただけである。

### 5.1. 書いた内容

- `nfr-index`: 8 カテゴリと分冊の一覧。書かれている分冊は `nfr-security-safety` だけで、ほかの 7 分冊は「未作成」と示した。7 カテゴリの目的と代表指標は、カタログ（`dct-non-functional-requirements`）の概要の写しで、確定したものではないと本文に書いた。
- `nfr-security-safety`: 受け持ちの分担、守りの 4 種類、守るもの、脅威（T-01〜T-13）、対象の境界、SpecDojo が守らない範囲、主体ごとの権限を表にした。要件は `nfr-sec-001`〜`nfr-sec-018` で、どれも件数（0 件）で判定する。種類との対応は、A が 001〜005、B が 006〜008、C が 009〜012、D が 013〜018 である。
- 「agent の書いたコードを、確かめる前に広い権限で動かさない」は `nfr-sec-004` である。
- 許可した `npm test` などが agent の書いたコードを動かす前提は、脅威 T-05 と「SpecDojo が守らない範囲」に入れた。

### 5.2. 満たせていない要件

`nfr-security-safety` の「例外運用」に 3 件を挙げた。どれも期限か承認者が `_UNDECIDED_` で、例外としては承認されていない。

- `nfr-sec-ex-001`（`nfr-sec-004`）: 親検証が、agent の書いたテストとコードを sandbox の外で実行する。予定の対応は PJR-JGP0・PJR-B229・PJR-MTKX。
- `nfr-sec-ex-002`（`nfr-sec-005`）: commit と統合の直前の比べ直しは未実装。対応は PJR-WNF1（0.23.0）。
- `nfr-sec-ex-003`（`nfr-sec-001`・`002`・`006`・`009`・`012`）: agent が runner と同じ権限でコードを実行できる環境では、起動前後の比較を回り込める変更が残る。種類と対策だけを書き、個別の経路は書いていない。

### 5.3. 利用者に決めてもらうこと

- 例外 3 件の承認者と期限。とくに `nfr-sec-ex-003` を、受け持ちの外として期限を置かないか、隔離しての実行の採否に合わせるか。
- `nfr-sec-004` の「確かめ」を、機械の検査（PJR-B229）だけで満たしたとみなすか、隔離しての実行まで求めるか。
- `nfr-sec-008`（配布する設定は確認の回避と範囲を限らない書き込みを与えない）を要件に残すか。守りの 4 種類そのものではなく、種類 B を支える既定値として入れた。
- 適用規制を「なし」とした前提（_ASSUMPTION_）と、認証の要件を置かない前提（SpecDojo は利用者のログインを持たない）でよいか。

### 5.4. 前提と残課題

- _ASSUMPTION_: 例外に挙げた 3 件のほかの要件が、今の実装で満たせているかは判定していない。ガイドと横断ルールの記述に依り、ソースとテストは読んでいない。`nfr-sec-008` は、横断ルールで `scp-SEC-001` の実装状況が「不明」のため、未確認と書いた。照合は設計（PJR-7QG0）と受入条件（PJR-0PN1）で行う。
- 検証先の `cbt-contracts`・`sac-security-safety`、仕様の `sf-execution-guard`、設計の `sysd-execution-security`、運用の `opd-access-management`・`opr-incident-response` は未作成で、文書では仮置きにした。できたら導線を wikilink に替える。
- 脅威の ID（T-01〜T-13）は rulebook に決まりがなく、設計の文書が対応を取れるように本書で付けた。
- `based_on` は書いていない。カタログの `depends_on` にある `prj-comparison-of-alternatives` は、セキュリティの要件の根拠にならないためである。根拠の決定（PJR-K34B）は本文と導線で示した。
- 横断ルール（`sysd-cross-cutting-policy`）の導線の表は `nfr-index` を「未作成」と書いたままである。同書は `ready` で本項目の対象の外のため、変えていない。

### 5.5. 利用者の決定（2026-12-29、indie）

- `nfr-sec-004`: 機械の検査（PJR-B229）だけでは「確かめた」とみなさない。隔離しての実行ができるまで例外に残す。
- `nfr-sec-ex-003`: 例外から外し、「SpecDojo が守らない範囲」の既知の限界として書く。
- `nfr-sec-008`: 要件に残す。
- 適用される法令・監査基準と、認証の要件は「なし」とする。
- 例外の承認者は `PO`。期限は、`nfr-sec-ex-001` が PJR-MTKX の設計を見て決める、`nfr-sec-ex-002` が 0.23.0 のリリース。

オーケストレーターが文書へ反映し、`feature/next-0230` に取り込んだ。

## 6. 関連ドキュメント

- [[nfr-index]]: 書いた成果物
- [[nfr-security-safety]]: 書いた成果物
- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria]]: 根拠の決定
- [[prj-0001:pjr-c1bv-agent-trust-boundary]]: 決定の元の案
- [[sysd-cross-cutting-policy]]: `scp-SEC-001`・`scp-SEC-002`・`scp-GIT-004`
- [[specdojo:exec-config-guide]]: 今の守りの説明
- [[prj-0001:pjr-c8sb-security-guard-spec]]、[[prj-0001:pjr-7qg0-security-guard-design]]、[[prj-0001:pjr-0pn1-security-acceptance-and-guides]]: 本書を元にする仕様・設計・受入条件
- [[prj-0001:pjr-jgp0-test-code-security-rules]]、[[prj-0001:pjr-b229-pre-validation-test-code-scan]]、[[prj-0001:pjr-mtkx-isolated-test-execution-design]]、[[prj-0001:pjr-wnf1-recheck-git-config-before-commit]]: 満たせていない要件の追跡先
