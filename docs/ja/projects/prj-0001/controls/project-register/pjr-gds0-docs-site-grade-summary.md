---
specdojo:
  id: prj-0001:pjr-gds0-docs-site-grade-summary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: review
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:35:09Z"
  due_on: null
  commit_type: fix
  commit_scope: docs-site
---

# PJR-GDS0 文書サイトで grade の結果がリポジトリの分割の後に表示されない

## 1. 課題内容

製品と project のリポジトリを分けた後、サイトが grade の記録を見つけられず要約が消えた。記録の場所を直し、折りたたみで指摘の中身も見られるようにする

## 2. 入力

- 原因は、readGradeSummary が自分のリポジトリの docs/ja/projects だけを見ること。記録は 2026-12-08 に specdojo-specdojo の execution/grade/results/cli へ移った
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close まで、0.19.0 に含めることを承認した。折りたたみで指摘の中身を出すのは indie の要望。site/next への push とリリースは含まない

## 3. 影響範囲

| 観点         | 影響                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| スコープ     | cli の `packages/docs-site/` とそのテスト                                  |
| スケジュール | 0.19.0 に含める                                                            |
| コスト       | なし                                                                       |
| 品質         | 公開中の stable と next の型の文書で、grade の要約が 2026-12-08 以降出ない |
| 関係者       | 文書サイトの読み手                                                         |

## 4. 対応方針

| 項目     | 内容                                                                                                      |
| -------- | --------------------------------------------------------------------------------------------------------- |
| 原因     | 記録を自分のリポジトリの `docs/ja/projects/` だけで探し、別のリポジトリとリポジトリ名のフォルダーを見ない |
| 対応策   | `external_projects` の project の記録も読み、要約を折りたたみにして指摘の中身を出す                       |
| 依存事項 | なし                                                                                                      |
| 完了条件 | 下の箇条書きのとおり                                                                                      |

- 文書サイト（`packages/docs-site/`）の本文の前に、grade の要約が再び出る。記録は次の順に探し、最初に見つかったものを使う。
  - 自分のリポジトリの project の `execution/grade/results/`（今までの場所）。
  - 設定の `external_projects` に宣言した project の `execution/grade/results/` と、その下のリポジトリ名のフォルダー（例: `results/cli/`）。記録の `document` と `path` の両方が、表示中の文書と一致するものだけを使い、別のリポジトリの同じ ID の文書の記録を出さない。
- 要約は折りたたみの見出しになり、開くと指摘の一覧が出る。閉じた状態の見た目は今の要約（判定・点数・指摘の件数・採点の日時・評価者）と同じ情報を持つ。キーボードで開閉できる。
- 指摘は、重い順（blocker・major・minor・note）、同じ重さの中は記録の順に並べ、重さ・行・該当箇所・説明を示す。説明は日本語のページでは `message_ja`、ないときと英語のページでは `message` を使う。観点の ID（`rule`）も添える。
- 指摘が 0 件のときは折りたたみにせず、要約だけを出す。
- 指摘の文は文字としてだけ描き、HTML や Vue の式として解釈しない。`{{`・`<script>`・バッククォートを含む指摘のテストがある。
- 記録の `content_hash` と、表示中の文書の元のファイルから求めた値が違うときは、要約に「採点後に変更あり」と示す（英語のページは英語）。求め方は `gradeContentHash` と同じとし、両方が同じ値になることのテストがある。サイト用に書き換えた後の文ではなく、元のファイルから求める。求められない文書では何も示さない。
- 記録の読み取りは、行の正規表現ではなく YAML として読む。読めない記録があってもサイトの組み立ては止めず、警告にする。
- `external_projects` を宣言していて、置き場があるのに、サイトのどの文書の記録も見つからないときは、組み立てのログに警告を 1 回出す。宣言した project が手元にないときは止めない。
- 記録の索引は組み立てごとに 1 回だけ作り、ページごとに全部の置き場を探さない。
- 分かれた構成（製品のリポジトリと、隣の project のリポジトリ）と、今までの 1 つのリポジトリの構成の両方で、記録を見つけるテストがある。
- 検索の結果とページの見出しの一覧（目次）に、指摘の文が混ざらない。
- `.github/workflows/` と、サイトの公開の手順は変えない。変える必要が出たら、案を対応結果に書く。`packages/docs-site/` の `package.json` と依存は変えない。
- docs-site の README に、grade の要約がどの記録から出るかを書いている。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、区分と利用者向けの行の文案を書いている。
- 英語の翻訳（`docs/en/`）、依存、`package.json` は変えない。試行のファイルを残さない。
- 上に挙げた範囲の外を直す必要が出たら、直さずに対応結果へ書く。決めていないことが要るなら、推測で決めずに止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade は run の後にオーケストレーターが流す。

## 5. 対応結果

### 5.1. 解決内容

- 記録の探索と読み取りを `cli:packages/docs-site/.vitepress/grade-records.ts` に分け、自分のリポジトリの project、`external_projects` の project（その下のリポジトリ名のフォルダーを含む）の順に探すようにした。置き場を調べるのは起動ごとに 1 回で、ページごとには索引を引く。
- 記録は、`document` と `path` の両方が表示中の文書の元のファイルと一致するものだけを使う。この条件は自分のリポジトリの記録にも当てる。`path` は、記録を持つリポジトリの主の作業ツリーから解決し、サイトを linked worktree で組み立てるときも主の作業ツリーの位置で比べる。公開の workflow の checkout の配置でも一致する計算になるため、`.github/workflows/` の変更は要らない。
- YAML の表示用ページ（`generated/<name>.md`）は、元の YAML と比べる。
- 要約は `<details>` にし、指摘を重い順に出す。指摘が 0 件のときは要約だけを出す。採点の後に元のファイルが変わった文書には「採点後に変更あり」（英語のページは `Changed after grading`）と示す。
- 指摘の文は Vue の補間だけで描く。VitePress は `pageData` をページの `<script>` に埋め込むため、`</script>` を含む指摘で組み立てが壊れないよう、`<` を含まない JSON の文字列にして渡す。
- YAML は、直接の依存の `vitepress-sidebar` が使う `gray-matter` の読み取りで読む。`package.json` と依存は変えていない。
- docs-site の README に、記録の探し方・一致の条件・警告を書いた。

### 5.2. 確認結果

- `cli:tests/packages/docs-site/grade-records.test.ts` を足した（20 件、成功）。分かれた構成と 1 つのリポジトリの構成、linked worktree、同じ ID の別の文書の除外、並び順と言語、`gradeContentHash` との一致、読めない記録、警告、`GradeSummary.vue` の描画（文字としての表示、見出しの要素が無いこと）を確かめる。
- 実際の `results/cli/` の記録 448 件を Vite の設定の読み込みを通して読み、文書が残る 440 件のうち 434 件が一致した。読めない記録は 0 件だった。一致した 434 件のうち 242 件は「採点後に変更あり」になる。残りの 8 件は、文書が今の作業ツリーに無い。
- サイト全体の組み立てと、ブラウザーでの開閉・検索・目次の表示は、executor の権限では実行できず、確かめていない。

### 5.3. 申し送り

- 取り込みの前後に `npm run docs:build` を 1 回流し、型の文書のページで、要約の表示、キーボードでの開閉、検索と目次に指摘の文が混ざらないことを確かめる。
- 一致しない 6 件（`bdd-register-entry`・`ccd-project-planning`・`cdt-register-type`・`ifx-file-agent-evidence`・`ifx-index`・`stsd-deliverable`）は、記録のファイル名が旧 ID の `prj-0001.<id>.yaml` のままで、CLI の命名の規則（`<id>.yaml`）でも引けない。docs-site では救わず、記録の改名か再採点を別の項目で扱う。
- 自分のリポジトリの `results/` の下のリポジトリ名のフォルダーは、完了条件に無いため見ない。project のリポジトリのサイトに `repos` の製品の文書を重ねて出す構成では、その文書の要約は出ない。要るなら別の項目で扱う。
- 試行のファイルが、この task の worktree の `tmp/gds0/`（Git の管理外）に残る。executor には削除の権限が無かったため、worktree と一緒に片付ける。

### 5.4. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: 「文書サイトで、製品と project のリポジトリを分けた構成のときに grade の要約が出ない不具合を直しました。`external_projects` に宣言した project の記録も読み、文書の `document` と `path` が一致するものだけを出します。要約は折りたたみになり、開くと指摘の重さ・行・該当箇所・説明を見られます。採点の後に変わった文書には「採点後に変更あり」と示します（PJR-GDS0）。」

### 5.5. オーケストレーターの確認（2026-12-17）

- cli の develop（`0540c94`）に取り込み、開発中の版の設定で文書サイトを組み立てた。330 ページに要約が出た（pass 302・needs-work 27・fail 1）。このうち 207 ページに「採点後に変更あり」が付いた。
- ブラウザーで `br-rulebook` を開き、キーボードで開閉できること、指摘の重さ・行・該当箇所・説明が出ることを画面で確かめた。指摘の文は、検索の索引と目次に入っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-xkks-grade-sidecar]]: grade の記録を成果物から切り離し、サイドカーへ移した項目。
