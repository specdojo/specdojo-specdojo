---
specdojo:
  id: prj-0001:xer-pjr-8x6j-20261228t111747z-83d6f29a
  type: exec-result
  task_id: PJR-8X6J
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8X6J/20261228T111747Z-83d6f29a/plan.md
  started_at: "2026-12-28T11:17:57.946Z"
  completed_at: "2026-12-28T11:29:41.573Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 運用の型 8 種（rulebook 8・template 2・sample 16）を全文読み、型ごとの判定・直すこと 7 件（F1〜F7）・indie が決めること 3 件（D1〜D3）・型の要点を個票の対応結果に書いた。判定は、直してから確定が `opd-index`・`opd`・`opr-index`、indie が決めるが `opr`・`otp-index`・`otp`・`cop-index`・`cop`。変更したファイルは個票だけで、型のファイルと `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: `opd-index` は直してから確定（F1）。`opd` は直してから確定（F2）。`opr-index` は直してから確定（F3・F4）。`opr` は indie が決める（D1、直すことは F2・F5・F6）。`otp-index` は indie が決める（D2、直すことは F7）。`otp` は indie が決める（D2 の結果に従う。直すことは無い）。`cop-index` と `cop` は indie が決める（D3）。
- F1（`opd-index`）: cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md 79 行の「分類ごとの応答目標（SLA）」が、同じ rulebook 31 行の SLA の定義（外部との約束）と sample（54 行・158〜163 行）に合わない。案: 79 行を「分類ごとの応答目標を示す。外部と合意した目標だけを SLA と呼ぶ」に変える。章の見出しは変えない。
- F2（`opd`・`opr`）: cli:docs/ja/specdojo/rulebooks/opd-rulebook.md 54 行と cli:docs/ja/specdojo/rulebooks/opr-rulebook.md 76 行の `based_on` の例にある `issue-*` は、対応する型も命名標準の接頭辞も無い。案: 登録簿の個票（`pjr-*`）に置き換える。対象の外の cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md 57 行にも同じ記述がある。
- F3（`opr-index`）: cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md 60 行の「優先度別の初動 SLA」を「優先度別の初動の期限」に変える。`opd-index` の SLA の定義と、template の「初動の期限」に合わせる。
- F4（`opr-index`）: cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md 31 行・73 行と cli:docs/ja/specdojo/rulebooks/opr-rulebook.md 38 行が、`opr-index` の共通規約に手順表の列・手順の記述書式を挙げるが、分冊の template と sample 7 件は別の列を使う。案: 31 行の「手順表の列、」と `opr-rulebook` 38 行の「・手順の記述書式」を消し、73 行を「`opr-index` の手順表の標準列は」にする。
- F5（`opr`）: cli:docs/ja/specdojo/rulebooks/opr-rulebook.md 160〜163 行の禁止事項が、優先度別の手順・証跡・承認とロールバック条件・リストア演習をどの分冊にも求める形で、84 行（該当の無い章は `opr-index 参照` などでよい）と sample に反する。案: 4 行に「その作業を扱う分冊で」を足す。
- F6（`opr`）: cli:docs/ja/specdojo/templates/opr-template.md 8 行の `id: _LOCAL_ID_` は、プロジェクト文書として置くと project の付かない ID になる。案: `opr-index` の template と同じ `id: _PROJECT_ID_:_LOCAL_ID_` に変える。scaffold がこの形を置き場に合った ID へ置き換えることは cli:src/catalog/generate.ts 93 行で確かめた。同じ形の template は対象の外にも 20 件以上ある。
- F7（`otp-index`）: cli:docs/ja/specdojo/samples/otp-index-sample.md 68〜72 行の優先度 P2・P3 の意味が、同じ題材の cli:docs/ja/specdojo/samples/opd-index-sample.md 76〜80 行と違う。案: 66 行に「この分類はハイパーケア期間だけに使い、クローズ後は `opd-index` の優先度に切り替える」の 1 文を足す。
- D1（`opr`、indie の判断）: 分冊 `opr-&lt;term&gt;` の 12 章すべて必須（該当の無い章は `なし`・`opr-index 参照`・`本書の範囲外` と理由）を、そのまま確定するか。A: 今のまま。B: `opd` と同じく手順を持つ章だけを置く（rulebook・template・sample 7 件を書き直す）。お勧めは A。
- D2（`otp-index`・`otp`、indie の判断）: 必須の章「初期増員体制（期間・当番・SLA）」と列「SLA目安」の SLA を、内部の応答の目安も含む語のまま確定するか。A: 見出しは変えず、cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md 18 行に語の範囲を示す 1 文を足す。B: 見出しと列名を「応答目標」に変える。C: 何もしない。お勧めは A。
- D3（`cop-index`・`cop`、indie の判断）: 分冊があるときの書く内容の分担。両方の rulebook が同じ 10 章・同じ列・分単位を求め、sample 2 件は同じ切替日の手順を両方に書き、時刻の基準（9:00 を T+0:00 と、正午を T）・充電の確認の実施者・判断者の連絡先が食い違う。A: 今のまま。B: 章は変えず、分担の文を両方の rulebook に足し、sample の時刻の基準をそろえて重なる行を寄せる。お勧めは B。
- 残り: F1〜F7 の修正と D1〜D3 の決定は、この項目では行っていない。型の `status` を `ready` にするのは indie の判断の後である。
- 完了条件の仮説は立てていない。個票の完了条件を基準にした。recipe はどの型にも無く、template の無い型は rulebook の宣言が `not-needed` か省略のため、入力のとおり指摘していない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8X6J` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                           | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-8X6J` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-operations` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T11:30:13.600Z |
| `prj-0001:PJR-8X6J` | `vscode`   | `develop`           | `feature/kata-pre-confirm-operations` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T11:30:13.600Z |

<!-- markdownlint-enable MD013 -->
