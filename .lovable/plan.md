# Refinamento geral do Bondmann Commercial Hub

## Produtos e imagens
- Adicionar arquivamento e restauração sem apagar solicitações ou histórico comercial.
- Permitir exclusão definitiva somente quando não houver vínculos impeditivos, com confirmação e mensagem específica.
- Manter fotos no armazenamento privado existente, com validação, substituição, remoção e exibição consistente.
- Preservar o modelo atual de catálogo até a confirmação sobre catálogo global ou por empresa.

## Personalização institucional
- Criar configurações de imagens públicas organizadas por seção, com upload, prévia, substituição, remoção e restauração do padrão.
- Restringir alterações ao administrador global; visitantes poderão apenas visualizar as imagens publicadas.
- Manter as imagens atuais como padrão e aplicar as personalizações às páginas públicas existentes.

## Aparência e navegação
- Ampliar o seletor atual com claro, escuro, automático, paletas predefinidas e cor principal, persistindo a preferência individual.
- Tornar a navegação pública persistente e flutuante, melhorar larguras, hierarquia e transições com respeito a movimento reduzido.
- Adicionar indicação do ambiente atual e ações autorizadas para alternar ou retornar entre Administração, Hub, Empresa, Representante e Cliente.
- Reorganizar a Área Restrita por Visão geral, Gestão comercial, Financeiro, Plataforma e Sistema, sem duplicar módulos, e estabilizar seu carregamento inicial.

## Detalhes técnicos
- Mudanças aditivas no banco para arquivamento e configurações institucionais, com RLS e permissões por função.
- Bucket privado para imagens institucionais e links temporários para visualização pública, seguindo o modelo já usado nas fotos de produtos.
- Preferências visuais individuais no armazenamento de configurações já existente, sem compartilhar preferências entre usuários.

## Validação
- Testes das regras de produtos e das preferências visuais.
- Fluxo real com registros DEMO: criar, editar, fotografar, arquivar, restaurar e excluir; limpar os registros ao final.
- Conferir persistência após recarregar, permissões, retorno entre áreas, navbar, temas e layouts em desktop e celular.
- Relatar apenas verificações executadas e eventuais limitações externas.
