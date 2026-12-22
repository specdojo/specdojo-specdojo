---
specdojo:
  id: prj-0001:pjr-wqpf-readme-quick-start-alignment
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:57:11Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T09:41:07Z"
  conclusion: README（日英）の始め方を今の init と版の上げ方に合わせた。npm pack した cli develop で手順 1〜6 を通し、init と init --exec を続けて流してから 1 回 commit する README の順で動くことを確かめた
---

# PJR-WQPF README の始め方が今の init と版の上げ方に合っていない

## 1. 課題内容

README.ja.md の手順 2 は init で exec に y を選ぶと書くが、今の対話の init は provider とニックネームの 2 問だけで exec は有効にならない。版の上げ方も README は specdojo update、Quick Start は @specdojo/update と食い違う。英語版の前に直す。

## 2. 入力

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- 確かめたこと: src/init/init.ts の collectInitAnswers は --project・--yes が無いとき provider と nickname だけを聞き、exec は --exec が無ければ無効。Quick Start は init --exec を案内しており正しい。README の手順 6 の exec run は agent の設定が無く止まる見込み（未確認）。

## 3. 影響範囲

| 観点         | 影響                                        |
| ------------ | ------------------------------------------- |
| スコープ     | cli の README.ja.md（と README.md）の始め方 |
| スケジュール | 12/26 まで。0.20.0（英語版）の前            |
| コスト       | 小（文書と手順の通し）                      |
| 品質         | 最初に読む手順が今の init と食い違わない    |
| 関係者       | 新しく導入する利用者                        |

## 4. 対応方針

- cli の `README.ja.md` の始め方の手順を、今の `npx specdojo init` の動き（対話では provider とニックネームの 2 問、exec は `--exec` か起動後のオーケストレーターで足す）に合わせる。Quick Start ガイドと同じ流れ・同じコマンドにする。
- 版の上げ方を Quick Start と同じく `npx @specdojo/update --dry-run` → `npx @specdojo/update` と書き、配ったファイルだけの確かめは `npx specdojo update --files-only` と書き分ける。
- 英語の README（`README.md`）がある場合は、同じ食い違いを同じように直す。
- README の手順どおりに、git 管理外の一時的なフォルダの新しい作業場所で `init` から `exec run` の前まで流し、手順が止まらないことを確かめる（agent は起動しなくてよい。`exec run --dry-run` か `exec plan` まで）。流したコマンドと結果を対応結果に書く。
- 確かめは `npm run lint:md`。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 5. 対応結果

日本語・英語 README の初期設定を対話の provider・ニックネームと `init --exec` に合わせ、更新手順を Quick Start に揃えた。

通し確認は未実施。取り込み後にオーケストレーターが一時作業場所で `init` から `exec plan` まで確認し、コマンドと結果を記録する。cli の `npm run lint:md` は親 runner が実行する。

CHANGELOG に書く事項: Fixed — README の初期設定と更新手順を現行の操作に合わせた。

オーケストレーターの確かめ（2026-12-21 未明）: 2 回目で通った（1 回目は通しの確かめを executor が行えず incomplete）。README.ja.md と README.md の手順 2 を「対話の init で provider とニックネームを答え、続けて init --exec --provider claude --project prj-0001 で exec を足す」に、版の上げ方を @specdojo/update の --dry-run → 実行、配ったファイルだけは update --files-only に直した。親の検証は通った。cli の develop に --no-ff で取り込んだ。残り: 一時フォルダでの通しの確かめは、オーケストレーターの実行が自動の確認で止められたため、まだ行っていない（indie の許可を得て行う）。気になる点: Quick Start は init の後に一度 commit してから init --exec を流すが、README は 2 つを続けて流してから 1 回 commit する。通しの確かめでどちらでも動くかを見る。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|クイックスタートガイド]]
