---
specdojo:
  id: prj-0001:pjr-b1wj-kata-pre-confirm-fixes-2
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:05:00Z"
  due_on: null
  completed_at: "2026-12-28T02:37:55Z"
  conclusion: 業務・データ・連携・移行の型の、動かないコマンドと矛盾・抜けを直した。0.23.0 に入る
  derived_from:
    - PJR-V9RD
    - PJR-WVDE
    - PJR-3FMY
  commit_type: fix
  commit_scope: kata
---

# PJR-B1WJ 業務・データ・連携・移行の型の、確定の前の直しをする

## 1. 概要

Fable のレビューで見つかった、動かないコマンド・矛盾・抜けのうち、選ぶことの無いものを直す。

## 2. 入力

- 由来: PJR-V9RD・PJR-WVDE・PJR-3FMY（Fable のレビュー）の対応結果。番号は、それぞれの「直すことの一覧」のもの
- 進め方: indie が承認した「Fable が読み、opus が直し、直した所を Fable が見直し、indie が確定する」の、直しの段である。indie が選ぶことは、別の項目で行う
- indie の方針（2026-12-28）: recipe の要否は PJR-SQNJ で決める。template は、rulebook と sample が確定した後に、無い型へ足す
- 対象: `cli:docs/ja/specdojo/` の `gl`・`dmd-index`・`dss`・`ifx-cmd`・`cdsd`・`bes-index`・`bps`・`mip-index`・`imp-operations`・`imp-interface` の型と、対応する英語版
- 入れる版: 0.23.0

### 2.1. PJR-V9RD の写し: 直すことの一覧

確定の前に直すもの:

| No  | 型          | 場所                                                            | 問題                                                                                                                                                                                                                                                                     | 直し方の案                                                                                                                                                                                      |
| --- | ----------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | `gl`        | `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md` の 65 行        | 参照検査が `node packages/docs-lint/bin/specdojo-docs-lint.js glossary-references` で、`packages/docs-lint/` は specdojo-cli にしか無い。構造検査の `npm run validate:schema:file` も、利用者のリポジトリの `package.json` には無い（この project のリポジトリにも無い） | 構造検査を `npx specdojo-docs-lint yaml-schema --schema docs/specdojo/schemas/v1/gl.schema.yaml --data <対象.yaml>`、参照検査を `npx specdojo-docs-lint glossary-references <対象.yaml>` にする |
| F2  | `dmd-index` | `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md` の 23 行 | `_UNDECIDED_` の箇条書きが `recipe`・`template` の要否を未判断と書き、7・9 行の `not-needed` と矛盾する。扱い先とする PJR-WYTX は 2026-11-29 に完了済みで、同梱の型に project の登録簿の ID が残っている。前の採点も minor の finding 2 件で同じ点を指している           | 23 行の箇条書きを消す。`not-needed` の理由を残すなら、`dss` の rulebook と同じ形で「章構成・判断基準・完成例が揃うため、`recipe`・`template` は `not-needed` とする」と書く                     |
| F3  | `dss`       | `cli:docs/ja/specdojo/rulebooks/dss-rulebook.md` の 45 行       | 「プロダクト成果物は…、プロジェクト限定なら…に置き、ID は `<project-id>:dss-<term>` とします」が、プロダクト成果物の ID にもかかる。ID・ファイル命名標準の「一つの題材で通しの文書を作るときのID」は、`docs/ja/product/` の配下に namespace を付けないと定めている       | 文を分ける。「プロダクト成果物は `docs/ja/product/040-system-design/` に置き、ID は `dss-<term>` とします。プロジェクト限定なら…に置き、ID は `<project-id>:dss-<term>` とします」              |

indie が決めるもの:

| No  | 型    | 場所                                                      | 選ぶこと                                                                                                                                                                                                                                                                                                                                                                                                                                          | 選択肢                                                                                                                                                                                                                                                  | お勧め                                                                                                                                       |
| --- | ----- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | `dmd` | `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md` の 43 行 | `<term>` は「用語集(GL)の論理名キー」で、用語集が無ければ「用語集を作るときにそのキーを登録します」とある。`gl` の型の用語は `tm-` の ID と `term` だけを持ち、schema は項目の追加を許さないため、登録先が無い。sample の `credit-data` も `gl` の sample に無い。同じ文言が `mtp`・`cop`・`otp`・`opd`・`opr` と、テストの一覧の型 5 本（`atc-index`・`etc-index`・`itc-index`・`stc-index`・`utc-index`）の、合わせて 10 本の rulebook にもある | A: `dmd` の 43 行だけを「対象のデータ領域を表す英小文字 kebab-case の名詞句（例: `order-data`）。用語集に同じ概念の用語があれば、その呼び方に合わせる」に直して確定し、残り 10 本は別の todo で直す。B: 今のまま確定し、11 本をまとめて別の todo で直す | A。直すのは 1 行で、既に付けたファイル名と ID は変わらない。`gl` と `dmd` を同じ回に確定するなら、2 つの型の間の食い違いを残さないほうがよい |

確定の後でよいもの（書く内容を変えず、利用者が困らない）:

- `bes-index`: `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md` の 43 行の「BES 作成ルールの行削除の選択肢は本一覧では採りません」。`bes` の rulebook に行を削除する選択肢は無い。この句を消す。
- `bes-index`: `bes` の rulebook の 29 行は一覧を「業務イベント一覧（BEL）」と略し、`bes-index` の rulebook は「BES Index」と書く。どちらかにそろえる。
- `bps`: `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md` の 150・151 行と、`dmd-index` の rulebook の 89 行は、禁止事項の理由が `-` である。Rulebook 記述標準の「禁止事項の章の形」は 1 行に理由を書くと定めている。
- `dmd`: rulebook の 45 行は H1 を `# データ移行設計: <対象名>` と定め、template の 18 行は `# _DELIVERABLE_NAME_` である。成果物カタログの名前をこの形にしないと H1 が合わない。template の H1 を `# データ移行設計: _TARGET_NAME_` のようにするか、rulebook にカタログの名前の付け方を足す。

### 2.2. PJR-WVDE の写し: 直すことの一覧（確定の前）

- F-1（`ifx-cmd`）: `cli:docs/ja/specdojo/rulebooks/ifx-cmd-rulebook.md` の本文に、schema の文字列の列挙値 12 個が出てこない。
  - 根拠: [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]] の「運用ルール」は、`status: ready` で `target_format: yaml` の rulebook に schema の列挙値の明記を求め、`cli:packages/docs-lint/src/validate-rulebook-schema-enums.ts` が検査する。`ifx-cmd` は対象 8 種のうち schema（`ifx-cmd.schema.yaml`）を持つ唯一の型で、`ready` にした時点で初めて検査の対象になる。
  - 足りない値: `template`、`draft`、`ready`、`deprecated`（45・47 行の表）、`argument`、`option`、`positional`、`literal`、`generated`、`config`、`secret`、`user_input`（69 行の `arguments` の段落）。`api` と終了コードの区分 7 個は本文にある。
  - 直し方の案: 45 行の `type` の値を「`api`（雛形自身は `template`）」、47 行の `status` の値を「`draft` / `ready` / `deprecated`」にする（`ready` 済みの `ifx-index` の rulebook と同じ書き方）。69 行の段落に、既存仕様の `kind`（`argument` / `option` / `positional`）と `value_source`（`literal` / `generated` / `config` / `secret` / `user_input`）の値を 1 文で足す。
  - 確かめ方: 直した後、rulebook を `ready` にした状態で `npm run validate:schema:rulebook-enums`（cli）が通ること。
- F-2（`cdsd`）: `cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md` の 82 行「保管場所一覧（SLL）」と 101 行「SLL」。
  - 根拠: 保管場所の型は `sld`（[[specdojo:sld-rulebook]]）で、同 rulebook は「旧来の `sll-` プレフィックスは新規に採番しません」と定める。`cdsd` の sample は正しく `specdojo:sld-sample` を参照しており、rulebook だけが旧い。
  - 直し方の案: 2 か所の `SLL` を `SLD` にする。

### 2.3. PJR-WVDE の写し: 確定の後でよい直し

確定を止めないが、気づいた食い違いを残す。どれも後から直しても、書かれた成果物は変えずに済む。

- A-1（`sf-index`）: sample の「機能構成」は、つけ販売（`P-04`）を元の区分（販売）から「つけ」へ移しているが、理由を書いていない（入荷 `P-02` の移動には理由がある）。rulebook の「機能構成」は、区分を分けるときに理由を求める。
- A-2（`uis`・`clis`）: どちらも `part_of` に「所属する索引」を書けるが、画面や CLI の索引の型（rulebook と接頭辞）は無い。任意の項目なので書く人は空にでき、索引の型を足すときも今の成果物は変わらない。
- A-3（`uis`・`clis`）: 同じ役目の章の名前が、`uis` は「対象ユーザー/利用目的」、`clis` は「利用目的と対象ユーザー」で違う。どちらも誤りではなく、既存の成果物もそれぞれの名前で書かれている。章の名前は確定の後に変えると利用者が困るため、そろえるなら確定の前だが、そろえなくてよいと判断した。
- A-4（`cdr`）: カタログの `base_path` の例が `/.github/instructions` だけで、プロダクトのリポジトリが別のとき（`<repo>:.github/instructions`）に触れていない。カタログの rulebook が両方の形を定めているので、書く人はそちらで分かる。
- A-5（sample 同士）: 商品の識別子が、業務データ辞書と `ifx-msg` の sample では商品 ID（`PRD-001`）、`uis`・`ifx-api` の sample では 4〜13 桁の商品コードで、辞書の sample に商品コードが無い。

### 2.4. PJR-3FMY の写し: 直すことの一覧

パスは specdojo-cli のリポジトリの最上位からの相対である。

| ID  | 型               | 場所                                                                                         | 起きること                                                                                                                                                                                                                                                                                          | 直し方の案                                                                                                                                                                                             | 時期       |
| --- | ---------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| F1  | `mip-index`      | `docs/ja/specdojo/rulebooks/mip-index-rulebook.md` の 64 行（`based_on` の行）               | 例に `prj-scope`・`nfr-*`・`bac-*`・`sac-*`・`opd-index` を挙げるが、同梱のカタログ（`dct-migration-planning-template.yaml` の 23〜24 行）で `mip-index` の `depends_on` は `imp-business` だけである。例のとおり書くと、`src/catalog/build-references.ts` の 245〜246 行の検査がエラーを出す       | `mtp-rulebook.md` の 51 行と同じ注意「成果物カタログに `depends_on` がある場合は、その推移閉包内に限定する。範囲の外の成果物を根拠にするときは、先にカタログの `depends_on` へ加える」を説明の列に足す | 確定の前   |
| F2  | `imp-operations` | `docs/ja/specdojo/rulebooks/imp-operations-rulebook.md` の 54 行と 57 行                     | 「前提とした他の影響調査の ID」を書くよう求めるが、同梱のカタログ（`dct-impact-analysis-template.yaml` の 95〜96 行）で `imp-operations` の `depends_on` は `imp-business` だけである。プロジェクト全体の場面で `imp-data` や `imp-interface` を書くと、F1 と同じ検査がエラーを出す                 | `imp-business-rulebook.md` の 51 行の末尾と同じ形で、「カタログを使う場合は、先にその影響調査を `imp-operations` の `depends_on` へ加え、`based_on` を推移閉包の中に収める」を 57 行の箇条書きに足す   | 確定の前   |
| F3  | `imp-interface`  | `docs/ja/specdojo/samples/imp-interface-sample.md` の 25 行                                  | 切替日をそろえる相手に、非推奨の「影響調査（テスト）」を挙げている。同じ sample の 18 行と rulebook の 29 行は、テストへの影響を契約一覧（`cbt-contracts`）で扱うと定める。前の採点でも同じ指摘がある                                                                                               | 「影響調査（データ）・影響調査（テスト）と同じ」を「影響調査（データ）と同じ」にする                                                                                                                   | 確定の後可 |
| F4  | `mip-index`      | `docs/ja/specdojo/samples/mip-index-sample.md` の 86 行・137 行、同 template の 62 行・96 行 | sample の標準は、template のある型の sample の表の形を template に合わせると定める。体制・役割の表は template が 3 列（役割・担当・移行での分担）、sample が 4 列（役割・担当・責務・連絡/判断）で、ハイパーケアの表の行名も「旧システム」と「旧ノート」で違う。rulebook は列を定めず、矛盾ではない | template の表を sample の 4 列に合わせるか、sample を 3 列に直す。行名は「旧システム」にそろえ、中身でノートと書く                                                                                     | 確定の後可 |

- F1 と F2 の根は、`based_on` が `depends_on` の推移閉包に入るという検査の決まりが、文書の標準（`document-metadata-standard.md`・`rulebook-authoring-standard.md`）に書かれていないことにある。`cop-index`・`otp-index` の rulebook にも注意が無い。対象の外のため直す案には入れず、別の項目で扱うことを勧める。
- 検査は種別が `work` の成果物だけを見る。個別の変更要求の影響調査（種別 `control`）と、カタログを使わないプロジェクトでは F1・F2 のエラーは起きない。

## 3. 完了条件

- `gl`（V9RD の F1）: 構造の検査と参照の検査のコマンドを、利用者のリポジトリで動く形に直し、使い捨てのリポジトリで実際に動かして確かめてある。
- `dmd-index`（V9RD の F2）: 本文の `_UNDECIDED_` の行と、同梱の型に残る登録簿の ID を外してある。Frontmatter は、`template` の項目を省き（要るが、まだ無い）、`recipe` を `undecided` にする。
- `dss`（V9RD の F3）: プロダクト成果物とプロジェクト限定の場合で、配置と ID の文を分けてある。
- `ifx-cmd`（WVDE の F-1）: schema の列挙値を rulebook に書き、rulebook を `ready` にしたと仮定した検査が通ることを確かめてある。`status` は戻しておく。
- `cdsd`（WVDE の F-2）: 旧い略号を直してある。
- `mip-index`・`imp-operations`（3FMY の F1・F2）: `based_on` の範囲の注意を足してある。同じ検査の決まりを知らずに間違える型がほかに無いかを調べ、`cop-index`・`otp-index` も含めて対応結果に挙げてある。
- `imp-interface` の F3、`mip-index` の F4、`bes-index` の 2 件、`bps` と `dmd-index` の禁止事項の理由、`sf-index` の A-1 も直してある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                 |
| --- | -------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 「入力」にある写しを、今の本文・同梱カタログ・検査のコードと突き合わせた。直す前の失敗は流していない |
| 2   | 直してテストを足す                     | DEV  | done | 日英の型を直し、テストを 2 件足した                                                                  |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                                                    |

## 5. 対応結果

完了条件にある直しを日英の型に入れ、`gl` のコマンドと `ifx-cmd` の列挙値を確かめるテストを足した。

### 5.1. 実施内容

| 型                          | 直したこと                                                                                                                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gl`                        | 構造検査と参照検査を `npx specdojo-docs-lint yaml-schema …`・`npx specdojo-docs-lint glossary-references …` にした                                                                                |
| `dmd-index`                 | `_UNDECIDED_` の行を登録簿の ID ごと消し、`recipe` を `undecided` にし、`template` の項目を省いた。禁止事項の理由を書いた                                                                         |
| `dss`                       | プロダクト成果物とプロジェクト限定で、配置と ID の文を分けた                                                                                                                                      |
| `ifx-cmd`                   | `type`・`status` の値と、`arguments` の `kind`・`value_source` の値を書いた                                                                                                                       |
| `cdsd`                      | `SLL` を `SLD` にした（2 か所）                                                                                                                                                                   |
| `bes-index`・`bes`          | `bes-index` から行削除の選択肢の句を消した。一覧の略し方は、一覧の rulebook の題名に合わせて `BES Index` にそろえた                                                                               |
| `bps`                       | 禁止事項 2 行の理由を書いた                                                                                                                                                                       |
| `mip-index`                 | `based_on` に範囲の注意を足した。体制・役割の表は、連絡と判断の情報を残すため template を sample の 4 列に合わせた。ハイパーケアの表の行名は「旧システム」にそろえ、sample の中身にノートと書いた |
| `imp-operations`            | `based_on` に範囲の注意を足した。個別の変更要求では検査が働かないため、プロジェクト全体の場面に限って書いた                                                                                       |
| `imp-interface`・`sf-index` | sample から「影響調査（テスト）」を外した。`sf-index` の sample に、つけ販売（`P-04`）を「つけ」に入れる理由を書いた                                                                              |

- `dmd-index` の宣言が変わったため、`cli:docs/ja/specdojo/references/deliverables-reference.md` と英語版の「型」の列も `te:— re:—` にした。
- 英語版 15 ファイルをそろえ、`source_hash` と `date` を更新した。
- 足したテストは、`cli:tests/docs/specdojo/gl-rulebook-commands.integration.test.ts`（`vitest.docs.config.ts` にも登録）と、`cli:tests/packages/docs-lint/rulebook-schema-enums.test.ts` の `ifx-cmd` の 1 件である。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えていない。

### 5.2. 確かめたこと

- `gl`: テストが、パッケージだけを `node_modules` に置いた使い捨ての置き場を作り、rulebook の本文から取り出したコマンドを `npx --no-install` で流す。日英とも、正しい用語集で終了コード 0、`locale` の無い用語集と参照先の無い用語集で終了コード 1 になった。パッケージは開発中のものへのリンクで、npm に公開した版を入れて試したものではない。
- `ifx-cmd`: `status` を見ない検査の関数に日英の本文と schema を渡し、足りない列挙値が 0 件だった。`status` は `draft` のまま変えていないため、`ready` に書き換えてコマンドを流す確かめはしていない。
- 翻訳: `index stale-translations` で、469 件すべてが今の原文と一致した。`check:kata-column` も最新だった。

### 5.3. based_on の範囲を知らずに間違える型

rulebook の `based_on` の説明に範囲の注意が無く、勧める根拠が同梱カタログの `depends_on` の推移閉包に入らない型を挙げる。rulebook の行とカタログを目で突き合わせた結果で、実際のエラーは起こしていない。エラーになるのは、根拠の成果物も同じプロジェクトのカタログに載せた場合である。

| 型                                                                                                                                        | 勧める根拠                                          | 同梱カタログの `depends_on`                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- |
| `cop-index`                                                                                                                               | 切替判断に使った成果物（例は無い）                  | `mip-index`・`mtp-index`。`opd-*`・`nfr-*`・`dmd-<term>` は外               |
| `otp-index`                                                                                                                               | 作成済み文書（例の `cop-index` は範囲の中）         | `cop-index`。監視や体制の根拠になる `opd-*` は外                            |
| `dmd`                                                                                                                                     | `br-*`・`nfr-*`                                     | `dmd-index`                                                                 |
| `opd`・`opr`                                                                                                                              | `opd` は `nfr-*`・`sac-*`・`br-*`、`opr` は `nfr-*` | `opd-index`、`opr-index`                                                    |
| `bes-index`                                                                                                                               | 概念データフロー図（全体概要）                      | なし                                                                        |
| `br`・`uis`・`bds`                                                                                                                        | 先行成果物、業務プロセス・機能・イベント            | なし                                                                        |
| `nfr-index`                                                                                                                               | 業務仕様・アーキテクチャ方針・運用方針              | なし                                                                        |
| `nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety` | 業務や規程などの根拠文書                            | `nfr-index`                                                                 |
| `cbt-policy`                                                                                                                              | 受入条件・非機能要件・I/F 仕様                      | なし                                                                        |
| `cbt-contracts`・`cbt-consistency`・`cbt-smoke`                                                                                           | 契約や突き合わせの正本                              | `cbt-*` だけ                                                                |
| `sysd-index`・`tsd-index`・`tsd`・`ifd-mermaid`                                                                                           | 直接の根拠、上位設計、上位構成図                    | なし                                                                        |
| `cdfd-overview`                                                                                                                           | 目的・範囲・業務要求の根拠                          | 同梱カタログは `cdfd-_TERM_` で、なし                                       |
| `prj-stakeholder-register`                                                                                                                | 憲章                                                | `prj-overview`。憲章がこの文書に依存するため、`depends_on` へ足すと循環する |
| `prj-assumptions-constraints-dependencies`                                                                                                | 憲章                                                | `prj-scope`                                                                 |
| `pm-communication-plan`                                                                                                                   | ステークホルダー登録簿                              | `pm-plan`                                                                   |

- 同梱カタログに載っていないが、カタログへ足すと同じことが起きうる型は、`cop`（例に `dmd-*` がある）・`otp`・`tsp-index`・`etc-index`・`stc-index`・`sysd`・`dss`・`cdr` である。`atc-index`・`itc-index`・`utc-index` には注意がある。
- 根は、検査の決まりが [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] と [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]] に無いことにある。型ごとに足すより、標準に 1 か所書いて参照するほうが漏れない。

### 5.4. CHANGELOG に書く事項

- 区分「修正」: 「用語集の型（`gl`）の検査のコマンドを、利用者のリポジトリで動く `npx specdojo-docs-lint` の形に直しました。今までの形は、specdojo-cli のリポジトリでしか動きませんでした。」
- 区分「修正」: 「業務・データ・連携・移行の型の、矛盾と抜けを直しました。デザインシステム（`dss`）のプロダクト成果物の ID、外部コマンド連携仕様（`ifx-cmd`）の値の一覧、移行計画（`mip-index`）と影響調査（運用）（`imp-operations`）の `based_on` に書ける範囲などです。」
- 区分「変更」: 「移行計画の template の体制・役割の表を、役割・担当・責務・連絡/判断の 4 列にしました。前の 3 列で書いた文書は、そのまま使えます。」

### 5.5. 残課題

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の 369 行（英語版は 371 行）に、一覧の略号 `BEL` が残っている。この項目の対象の外のため直していない。
- `bdd`・`pm-members`・`ifx-file` の rulebook と、ドキュメントメタ情報標準は、今も `npm run validate:schema:file` を案内している。`gl` と同じく、利用者の `package.json` に script が無ければ動かない。
- `based_on` の範囲の注意は、上の表の型と標準について、別の項目で扱う。
- 「入力」のうち、完了条件に無い `dmd` の H1 と、A-2〜A-5 は直していない。
- 完成例 `kinuya-accounting-mip-index-sample` の体制の表は「役割・移行での分担」の 2 列で、template の 4 列と違う。対象に無いため直していない。
- 作業用の `tmp/b1wj/` が project の作業ツリーに残っている。commit の対象外である。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-v9rd-kata-confirm-review-business-data]]、[[prj-0001:pjr-wvde-kata-confirm-review-interface-design]]、[[prj-0001:pjr-3fmy-kata-confirm-review-migration]]
- 後で行うこと: [[prj-0001:pjr-sqnj-kata-recipe-necessity]]（recipe の要否）
- 直した型: [[specdojo:gl-rulebook]]、[[specdojo:dmd-index-rulebook]]、[[specdojo:dss-rulebook]]、[[specdojo:ifx-cmd-rulebook]]、[[specdojo:cdsd-rulebook]]、[[specdojo:bes-index-rulebook]]、[[specdojo:bes-rulebook]]、[[specdojo:bps-rulebook]]、[[specdojo:mip-index-rulebook]]、[[specdojo:imp-operations-rulebook]]
