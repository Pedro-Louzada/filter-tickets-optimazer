# Manifest

## Matches

É o array de domínios que a sua extensão vai rodar.

## JS

São os códigos que serão injetados no DOM.

## Run_at

Este parâmetro configura quando nossa extensão irá rodar.

Existem alguns valores para este parâmetro:

* document_start → antes do DOM
* document_end → DOM carregado
* document_idle → quando tudo estabilizou (melhor pra começar)

# Content Script

## MutationObserver

Isso é essencial em apps modernos (React, Angular, etc.), porque o DOM muda depois do load.

