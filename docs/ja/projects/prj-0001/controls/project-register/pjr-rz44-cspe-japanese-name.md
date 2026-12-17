---
specdojo:
  id: prj-0001:pjr-rz44-cspe-japanese-name
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-17T12:12:12Z"
  completed_at: "2026-12-17T17:09:17Z"
  conclusion: 「継続的仕様工学（Continuous Specification Engineering; CSpE）」を分野の正本に定め、関係する 3 文書をそろえて cli の develop へ取り込んだ（db134dd）。
  commit_type: docs
  commit_scope: philosophy
---

# PJR-RZ44 「SpecDojo の考え方」に分野の日本語名「継続的仕様工学」を加える

## 1. 概要

分野の正本に日本語名を定め、README と specdojo.org の書き方にそろえる

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 起票する。期限は未定
- README と specdojo.org（PJR-RF1S）は「継続的仕様工学（Continuous Specification Engineering; CSpE）」と書くが、正本の specdojo-philosophy には日本語名がない

## 3. 完了条件

- `specdojo-philosophy` の分野の章で、分野の名前を「継続的仕様工学（Continuous Specification Engineering; CSpE）」と定めている。初出の書き方の決まりも、この形に合わせる。
- 正式名称は英語の Continuous Specification Engineering のままとし、継続的仕様工学はその日本語名、Spec道はその愛称という関係が読み取れる。分野の定義と、近い概念との比べ方の意味は変えない。
- `needs-to-implementation-philosophy` と `specdojo-overview-guide` など、CSpE の初出がある日本語の文書を新しい形にそろえる。見出しを変える場合は、その見出しへのリンクと参照も直す。2 回目以降は `CSpE` と書く。
- `README.ja.md` と <https://specdojo.org> の書き方と食い違わない。
- 英語の定義文・英語版の文書・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証とオーケストレーターで確かめる。

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                                 |
| --- | --------------------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 正本の分野の章に日本語名と初出の書き方を定める            | DEV  | done | `specdojo-philosophy`                                |
| 2   | 他の日本語の文書の初出と、見出しの参照をそろえる          | DEV  | done | 要求から実装までの考え方・全体概要ガイド・普及の計画 |
| 3   | `README.ja.md` と <https://specdojo.org> の書き方と照らす | DEV  | done | 食い違いなし。どちらも変更していない                 |
| 4   | `CHANGELOG.md` に書く事項の文案を作る                     | DEV  | done | 対応結果に記載                                       |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/philosophy/specdojo-philosophy.md`: 分野の章の見出しを `分野: 継続的仕様工学` に変え、正式名称（英語）・日本語名・愛称の関係を書いた。日本語の定義の文は主語だけを新しい形にし、英語の定義の文は変えていない。`略称の扱い` の節は `名前と略称の書き方` に改め、日本語の文書の初出と 2 回目以降の書き方を定めた。近い概念との比べ方は、表の列名を `CSpE との関係` にしただけで、中身は変えていない。
- `cli:docs/ja/specdojo/philosophy/needs-to-implementation-philosophy.md`、`cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 初出を新しい形にし、正本の見出しへの参照を直した。
- `docs/ja/projects/prj-0001/030-project-management/pm-oss-outreach-plan.md`: 初出を新しい形にした。
- 登録簿の過去の個票とイベントは、当時の記録のため変えていない。

### 5.2. CHANGELOG に書く事項

`CHANGELOG.md` の `Unreleased` の「変更」に加える文案:

```markdown
- 「SpecDojo の考え方」で、SpecDojo が実践する分野 Continuous Specification Engineering（CSpE）の日本語名を「継続的仕様工学」と定めました。日本語の文書の初出は「継続的仕様工学（Continuous Specification Engineering; CSpE）」と書き、2 回目以降は CSpE と書きます。正式名称（英語）・略称・愛称の Spec道と、分野の定義の意味は変わりません（PJR-RZ44）。
```

### 5.3. 残課題

- 文書の検査は、親の検証とオーケストレーターで確かめる。
- `CHANGELOG.md` への転記は、オーケストレーターが行う。

## 6. 関連ドキュメント

- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]
- [[specdojo:needs-to-implementation-philosophy|要求から実装までの考え方]]
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]
- [[prj-0001:pm-oss-outreach-plan|v0.20.0 公開に向けた普及の計画]]
