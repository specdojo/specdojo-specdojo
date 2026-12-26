---
specdojo:
  id: prj-0001:pjr-5kwb-setup-reference-markdownlint-dedup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-26T10:20:50Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T10:33:29Z"
  conclusion: 既存の markdownlint の設定の扱いを config scaffold の節の 1 か所にまとめた
  commit_type: docs
  commit_scope: reference
---

# PJR-5KWB 導入のコマンドリファレンスで、markdownlint の設定の扱いの説明を 1 か所にまとめる

## 1. 概要

既存の markdownlint の設定を残す条件の説明が 4 か所で繰り返され、採点で要修正になったため

## 2. 入力

- 2026-12-26 の採点（run id gd-redo13-1226）の command-reference-setup の重大な指摘 F001（score 93、needs-work）
- indie が 2026-12-26 に「この調子で自律的に進めてください」と任せた範囲で、オーケストレーターが起票した

## 3. 完了条件

- 既存の markdownlint の設定の扱い（`--force` でも残す。`init` が作ったままの `.markdownlint.yaml` だけを置き換える）の説明が、`config scaffold` の節の 1 か所にまとまっている。`config init`・`--slidev`・移行手順の後の説明は、そこへの短い案内になっている。
- まとめる前にあった事実（残す条件、置き換える条件、表示される案内、移行の手順）が落ちていない。落としたものがあれば、理由を対応結果に書いてある。
- 説明が実装の動きと合っていることを、実装かテストを読んで確かめてある。
- コマンドの説明・オプションの表・ほかの節の内容は変えない。見出しへのリンクが切れない。
- 英語版も同じ構成に直し、翻訳元のハッシュを更新してある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作って書く（無ければ「なし」）。
- 整形・markdownlint・翻訳元の検査を流す。全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                 |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------ |
| 1   | 重複する説明と、実装の動きを確かめる | DEV  | done | 実装とテストを読んで確かめた         |
| 2   | 1 か所にまとめ、日英の文書をそろえる | DEV  | done | `config scaffold` の節にまとめた     |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 全件のテストと lint は親の検証で行う |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/references/command-reference-setup.md`: `config scaffold` の節に「既存の markdownlint の設定の扱い」という太字の題の段落を置き、残す条件・置き換える条件・表示される案内をまとめた。`config init`・`--slidev`・移行手順の後の説明は、そこへの短い案内にした。`--lefthook` の説明にあった同じ文は、直後に正本があるため案内を置かずに削った。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 同じ構成に直し、`source_hash` を更新した。翻訳の日付は同日のため変わらない。
- 見出しは増減・変更していない。日英の文書と `README.md`、このリポジトリの `docs/` に、この文書の見出しへのリンクは無かった。

### 5.2. 実装との照合

| 説明                                                     | 確かめた場所                                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `init`・`config init` は既存の設定があれば追加しない     | `src/shared/markdownlint-config.ts` の `ensureMarkdownlintConfig`                     |
| `--force` でも残し、競合すれば新しい設定を作らず案内する | `src/shared/markdownlint-scaffold.ts` と `tests/src/shared/lefthook-scaffold.test.ts` |
| 作ったままの `.markdownlint.yaml` だけを置き換える       | 同上（規則の変更・注釈の追加があれば残すテストを含む）                                |
| `.markdownlintignore` は `--force` でも残す              | `src/shared/lefthook-scaffold.ts`・`src/shared/slidev-scaffold.ts`                    |

まとめる前の事実で落としたものは無い。実装に合わせ、次の 2 点を明確にした。

- `.markdownlintignore` に足す行を表示するのは、`--slidev` を付けたときだけである。
- 移行方法を表示するのは、`.markdownlint.*` を残したときだけである。

### 5.3. 検証

- Prettier、markdownlint（日英の 2 文書）、`npx specdojo index stale-translations`（467 件すべて fresh）が通った。
- 対訳の構成の検査は executor の権限で単独に起動できなかった。親の検証の `cli:test-docs` に含まれる `tests/docs/specdojo/translations.test.ts` で確かめる。

### 5.4. CHANGELOG に書く事項

なし

### 5.5. 残課題

なし

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
