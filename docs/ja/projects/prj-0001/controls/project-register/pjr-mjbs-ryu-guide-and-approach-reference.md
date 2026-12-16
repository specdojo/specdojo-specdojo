---
specdojo:
  id: prj-0001:pjr-mjbs-ryu-guide-and-approach-reference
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
  registered_at: "2026-12-16T14:16:19Z"
  due_on: null
  completed_at: "2026-12-16T15:54:08Z"
  conclusion: 流のガイドを独立した区分に置き、approach の一覧をリファレンスへ分けた
  commit_type: docs
  commit_scope: guides
---

# PJR-MJBS 流のガイドを独立した区分に置き、approach の一覧をリファレンスへ分ける

## 1. 概要

流のガイドが「型で作る」の中にあって見つけにくいため、メニューの区分を分け、半分以上を占める approach の一覧をリファレンスへ移す

## 2. 入力

- 流のガイド（ryu-guide）は PJR-A45T で独立させてある。メニューは「型で作る」「流を選ぶ」「技で回す」の3つに分ける案を indie が承認した
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close までを承認した。push とリリースは含まない

## 3. 完了条件

- 文書サイトのガイドのメニューが、「型で作る」「流を選ぶ」「技で回す」の 3 つに分かれ、流のガイド（`ryu-guide`）が「流を選ぶ」にある（`packages/docs-site/.vitepress/sidebar-config.ts`）。この並びのテストがある。
- `approach` の一覧を、新しいリファレンス `docs/ja/specdojo/references/approach-reference.md`（ID は `specdojo:approach-reference`、H1 は「approach リファレンス」）へ移している。6 つの分類、値ごとの流の名前・参照方針・対応するテンプレートの表と、一覧に付く図を含む。移す前と後で、`approach` の値と、対応するテンプレートの対応に漏れも変化もない。
- 流のガイドには、`approach` の選び方（判断の図）、守破離の考え方、代表的な使い分け、参照の共通原則、カタログなしの進め方、型のメンテナンスの進め方、review への適用が残る。一覧はリファレンスへの参照にし、同じ表を 2 か所に置かない。
- 流のガイドの冒頭だけで、流とは何か、型・技とどう違うか、迷ったときに最初に選ぶものが分かる。語の定義の正本は全体概要ガイドのままとする。
- 流のガイドの ID とファイル名は変えない。
- 流のガイドを参照している文書とコードのうち、一覧を指すものは新しいリファレンスへ、選び方を指すものは流のガイドへ向いている。見出しの名前で参照している箇所に、なくなった見出しを指すものがない。
- 全体概要ガイドの文書の案内と、リファレンスのメニューに、新しいリファレンスへの導線がある。
- `approach` の値・意味・参照方針・実行の動きは変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、区分と利用者向けの行の文案を書いている。
- 英語の翻訳（`docs/en/`）、依存、`package.json` は変えない。試行のファイルを残さない。
- 上に挙げた範囲の外を直す必要が出たら、直さずに対応結果へ書く。決めていないことが要るなら、推測で決めずに止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade は run の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ                                              |
| --- | ---------------------------------------------------- | ------------------ | ---- | ------------------------------------------------- |
| 1   | 完了条件の内容を直す                                 | DEV                | done | 対応結果のとおり                                  |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | done | 確かめて cli の develop へ取り込んだ（`16f27dd`） |

## 5. 対応結果

### 5.1. 実施内容

- メニュー: `cli:packages/docs-site/.vitepress/sidebar-config.ts` のガイドに「流を選ぶ」を足し、「型で作る」「流を選ぶ」「技で回す」の順にした。流のガイドは「流を選ぶ」だけに置き、リファレンスに「approach リファレンス」を足した。並び・置き場所・表示名のテストを `cli:tests/packages/docs-site/sidebar-config.test.ts` に足した。
- リファレンス: `cli:docs/ja/specdojo/references/approach-reference.md` を新設し、6 分類の表と図を流のガイドから移した。表と図の行が移す前と同じこと、schema の `Approach` の 20 個の値がすべて載っていることを確かめた。
- 流のガイド: 一覧を除き、冒頭に流とは何か・型と技との違い・迷ったときの最初の選択を書いた。守破離の考え方、`draft` と `fully-guided` の使い分け、文脈の置き場所の使い分けは独立した節にした。ID・ファイル名と、ほかの文書が名前で参照している見出しは変えていない。
- 参照先: 値ごとの意味・参照方針・流の名前を指す箇所を新しいリファレンスへ向けた。対象は、ガイド 7 件（全体概要・型の構成・型の活用・ドキュメント構成・exec設定・Schedule設計・シビックテック入門）、用語集 `gl-planning.yaml`、`exec-templates` の 9 件（`fully-guided`・`recipe-guided`・`freeform`・`retrofit` の edit / review と `bootstrap` の edit）である。選び方・共通原則・メンテナンス・review への適用を指す箇所は流のガイドのままにした。
- 全体概要ガイドの `目的別の次の読み物` に、流のガイドと新しいリファレンスの行を足した。

### 5.2. CHANGELOG に書く事項

区分は「変更」とする。文案は次のとおり。

- 文書サイトのガイドのメニューを「型で作る」「流を選ぶ」「技で回す」に分け、流（進め方）ガイドを「流を選ぶ」に置きました。`approach` の値ごとの流の名前・参照方針・対応テンプレートの一覧は、新しい「approach リファレンス」（`specdojo:approach-reference`）へ移しました。流のガイドの ID と、`approach` の値・動きは変わりません（PJR-MJBS）。

### 5.3. 申し送り

- 英語のシビックテック入門ガイド（`docs/en/`）は、`retrofit` の説明の参照先が流のガイドのままである。リンクは切れないが、日本語版は approach リファレンスを指す。英語の翻訳は変えない条件のため直していない。
- `status: ready` の全体概要ガイドと型の構成ガイドを、参照先と表の行だけ変えた。`status` は変えていない。
- 作業用の `tmp/split.py`（未使用）が project の worktree に残っている。削除のコマンドが許可されなかった。`tmp/` は Git の対象外なので commit には入らない。worktree を片付けるときに消える。

### 5.4. オーケストレーターの確認（2026-12-17）

- `approach` 21 種と対応するテンプレートを、移す前と機械的に照らし、完全に一致した。なくなった見出しを指す参照はなかった。
- 流のガイドは 27,466 字から 18,125 字になった。文書サイトの組み立てとテスト 735 件が通った。

## 6. 関連ドキュメント

- [[specdojo:ryu-guide|流（進め方）ガイド]]
- `specdojo:approach-reference`（この項目で新設）
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]
