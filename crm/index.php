<?php
session_name("crmimob");
session_start();

require __DIR__ . "/conexao.php";
$config = is_file(__DIR__ . "/config.php") ? require __DIR__ . "/config.php" : null;
$senhaPainel = is_array($config) ? (string) ($config["painel_senha"] ?? "") : "";
$origensManuais = ["Telefone", "Balcão", "Portal", "Indicação", "Outro"];
$erro = "";

function crm_volta($ancora = "")
{
    header("Location: " . crm_url_painel($ancora));
    exit;
}

function crm_tabela_anotacoes($pdo)
{
    try {
        $pdo->exec(
            "CREATE TABLE IF NOT EXISTS anotacoes (
              id INT UNSIGNED NOT NULL AUTO_INCREMENT,
              contato_id INT UNSIGNED NOT NULL,
              criado_em DATETIME NOT NULL,
              texto TEXT NOT NULL,
              PRIMARY KEY (id),
              KEY idx_anotacoes_contato (contato_id)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
        );
    } catch (Exception $falha) {
    }
}

if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["senha"])) {
    $digitada = (string) $_POST["senha"];
    if ($senhaPainel !== "" && hash_equals($senhaPainel, $digitada)) {
        session_regenerate_id(true);
        $_SESSION["crm"] = true;
        crm_volta();
    }
    $erro = "Senha incorreta.";
}

$entrou = !empty($_SESSION["crm"]);
if ($entrou && empty($_SESSION["crm_token"])) {
    $_SESSION["crm_token"] = bin2hex(random_bytes(16));
}
$token = $entrou ? $_SESSION["crm_token"] : "";
$aviso = (string) ($_SESSION["crm_aviso"] ?? "");
unset($_SESSION["crm_aviso"]);

$novo = ["nome" => "", "telefone" => "", "origem" => "Telefone", "assunto" => "", "detalhes" => ""];
$erroNovo = "";

if ($entrou && $_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["acao"])) {
    if (!hash_equals($token, (string) ($_POST["token"] ?? ""))) {
        $_SESSION["crm_aviso"] = "A página ficou aberta muito tempo. Tente de novo.";
        crm_volta();
    }
    try {
        $pdo = crm_pdo();
    } catch (Exception $falha) {
        $pdo = null;
    }
    if (!$pdo) {
        $_SESSION["crm_aviso"] = "O banco ainda não está configurado, então nada foi salvo.";
        crm_volta();
    }

    if ($_POST["acao"] === "novo") {
        foreach ($novo as $campo => $padrao) {
            $novo[$campo] = trim((string) ($_POST[$campo] ?? $padrao));
        }
        if (!in_array($novo["origem"], $origensManuais, true)) {
            $novo["origem"] = "Outro";
        }
        $digitos = preg_replace("/\D+/", "", $novo["telefone"]);
        if ($novo["nome"] === "" || strlen($novo["nome"]) > 120 || strlen($digitos) < 10 || strlen($digitos) > 13) {
            $erroNovo = "Informe o nome e o telefone com DDD.";
        } else {
            crm_esquema_contatos($pdo);
            $inserir = $pdo->prepare(
                "INSERT INTO contatos (criado_em, nome, telefone, origem, tipo, assunto, pagina, detalhes, imovel_codigo, imovel_rotulo, imovel_slug)
                 VALUES (:criado_em, :nome, :telefone, :origem, 'manual', :assunto, :pagina, :detalhes, '', '', '')"
            );
            $inserir->execute([
                ":criado_em" => crm_agora(),
                ":nome" => $novo["nome"],
                ":telefone" => $novo["telefone"],
                ":origem" => $novo["origem"],
                ":assunto" => crm_corta($novo["assunto"], 800),
                ":pagina" => "",
                ":detalhes" => crm_corta($novo["detalhes"], 8000)
            ]);
            $_SESSION["crm_aviso"] = "Contato de " . $novo["nome"] . " salvo.";
            crm_volta("contato-" . $pdo->lastInsertId());
        }
    }

    if ($_POST["acao"] === "anotar") {
        $contatoId = (int) ($_POST["contato"] ?? 0);
        $texto = trim((string) ($_POST["texto"] ?? ""));
        if ($contatoId > 0 && $texto !== "") {
            crm_tabela_anotacoes($pdo);
            $inserir = $pdo->prepare("INSERT INTO anotacoes (contato_id, criado_em, texto) VALUES (:contato, :criado_em, :texto)");
            $inserir->execute([
                ":contato" => $contatoId,
                ":criado_em" => crm_agora(),
                ":texto" => crm_corta($texto, 4000)
            ]);
        }
        crm_volta("contato-" . $contatoId);
    }
}

$contatos = [];
$anotacoes = [];
$avisoBanco = "";
$avisoAnotacoes = "";

if ($entrou) {
    try {
        $pdo = crm_pdo();
        if (!$pdo) {
            $avisoBanco = "O banco ainda não está configurado. Crie um banco novo na Hostinger, importe crm/banco.sql e preencha crm/config.php.";
        } else {
            crm_esquema_contatos($pdo);
            $consulta = $pdo->query(
                "SELECT id, criado_em, nome, telefone, origem, tipo, assunto, pagina, detalhes, imovel_codigo, imovel_rotulo, imovel_slug
                 FROM contatos ORDER BY criado_em DESC, id DESC LIMIT 300"
            );
            $contatos = $consulta->fetchAll();
        }
    } catch (Exception $falha) {
        $avisoBanco = "Não foi possível ler a lista. Confira o nome, o usuário e a senha do banco em crm/config.php.";
    }

    if ($contatos) {
        try {
            crm_tabela_anotacoes($pdo);
            $ids = array_map("intval", array_column($contatos, "id"));
            $marcas = implode(",", array_fill(0, count($ids), "?"));
            $consulta = $pdo->prepare("SELECT contato_id, criado_em, texto FROM anotacoes WHERE contato_id IN ($marcas) ORDER BY criado_em ASC, id ASC");
            $consulta->execute($ids);
            foreach ($consulta->fetchAll() as $nota) {
                $anotacoes[(int) $nota["contato_id"]][] = $nota;
            }
        } catch (Exception $falha) {
            $avisoAnotacoes = "As anotações não puderam ser lidas. Importe de novo o arquivo crm/banco.sql no banco.";
        }
    }
}

function crm_h($texto)
{
    return htmlspecialchars((string) $texto, ENT_QUOTES, "UTF-8");
}

function crm_quando($data)
{
    $momento = DateTime::createFromFormat("Y-m-d H:i:s", (string) $data);
    if (!$momento) {
        return (string) $data;
    }
    return $momento->format("d/m/Y H:i");
}

function crm_whats($telefone)
{
    $digitos = preg_replace("/\D+/", "", (string) $telefone);
    if (strlen($digitos) >= 10 && strlen($digitos) <= 11) {
        $digitos = "55" . $digitos;
    }
    return "https://wa.me/" . $digitos;
}

function crm_rotulo_tipo($tipo)
{
    $tipo = (string) $tipo;
    if ($tipo === "formulario") {
        return "Formulário no site";
    }
    if ($tipo === "mini") {
        return "Mini cadastro (WhatsApp)";
    }
    if ($tipo === "manual") {
        return "Lançamento manual";
    }
    return "";
}

function crm_link_imovel($slug)
{
    $slug = trim((string) $slug);
    if ($slug === "") {
        return "";
    }
    return "../imovel?id=" . rawurlencode($slug);
}

function crm_chave_busca($texto)
{
    $texto = (string) $texto;
    if (function_exists("mb_strtolower")) {
        $texto = mb_strtolower($texto, "UTF-8");
    } else {
        $texto = strtolower($texto);
    }
    if (function_exists("iconv")) {
        $sem = @iconv("UTF-8", "ASCII//TRANSLIT//IGNORE", $texto);
        if ($sem !== false) {
            $texto = $sem;
        }
    }
    return preg_replace("/\s+/u", " ", trim($texto));
}

function crm_texto_busca(array $contato, array $notas)
{
    $partes = [
        $contato["nome"] ?? "",
        $contato["telefone"] ?? "",
        preg_replace("/\D+/", "", (string) ($contato["telefone"] ?? "")),
        $contato["origem"] ?? "",
        $contato["assunto"] ?? "",
        $contato["detalhes"] ?? "",
        $contato["imovel_codigo"] ?? "",
        $contato["imovel_rotulo"] ?? "",
        crm_rotulo_tipo($contato["tipo"] ?? "")
    ];
    foreach ($notas as $nota) {
        $partes[] = $nota["texto"] ?? "";
    }
    return crm_chave_busca(implode(" ", $partes));
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Contatos · José Amim Alexandre</title>
  <link rel="stylesheet" href="crm.css">
</head>
<body class="crm-pagina">
  <main class="crm-caixa">
    <?php if (!$entrou): ?>
      <h1>Contatos</h1>
      <p>Lista de quem enviou nome e telefone no site.</p>
      <?php if ($erro !== ""): ?><p class="crm-erro"><?= crm_h($erro) ?></p><?php endif; ?>
      <form method="post" class="crm-login">
        <label>Senha
          <input type="password" name="senha" autocomplete="current-password" required>
        </label>
        <button type="submit">Entrar</button>
      </form>
    <?php else: ?>
      <div class="crm-topo">
        <h1>Contatos</h1>
        <a href="sair.php">Sair</a>
      </div>
      <p>Cada linha é uma pessoa, da <strong>mais recente</strong> para a mais antiga. Digite, clique em <strong>Buscar</strong> e a lista mostra <strong>só</strong> quem combina (na mesma ordem de data).</p>
      <?php if ($aviso !== ""): ?><p class="crm-ok"><?= crm_h($aviso) ?></p><?php endif; ?>
      <?php if ($avisoBanco !== ""): ?><p class="crm-erro"><?= crm_h($avisoBanco) ?></p><?php endif; ?>
      <?php if ($avisoAnotacoes !== ""): ?><p class="crm-erro"><?= crm_h($avisoAnotacoes) ?></p><?php endif; ?>

      <details class="crm-novo"<?= $erroNovo !== "" ? " open" : "" ?>>
        <summary>+ Novo contato</summary>
        <p>Para quem chegou por telefone, no balcão, por portal ou por indicação.</p>
        <?php if ($erroNovo !== ""): ?><p class="crm-erro"><?= crm_h($erroNovo) ?></p><?php endif; ?>
        <form method="post" class="crm-form">
          <input type="hidden" name="acao" value="novo">
          <input type="hidden" name="token" value="<?= crm_h($token) ?>">
          <label>Nome
            <input type="text" name="nome" value="<?= crm_h($novo["nome"]) ?>" maxlength="120" required>
          </label>
          <label>Telefone com DDD
            <input type="tel" name="telefone" value="<?= crm_h($novo["telefone"]) ?>" inputmode="tel" placeholder="(14) 90000-0000" required>
          </label>
          <label>Chegou por
            <select name="origem">
              <?php foreach ($origensManuais as $opcao): ?>
                <option value="<?= crm_h($opcao) ?>"<?= $novo["origem"] === $opcao ? " selected" : "" ?>><?= crm_h($opcao) ?></option>
              <?php endforeach; ?>
            </select>
          </label>
          <label>Assunto ou o que procura
            <input type="text" name="assunto" value="<?= crm_h($novo["assunto"]) ?>" maxlength="800" placeholder="Ex.: quer alugar casa no Centro">
          </label>
          <label class="crm-largo">Observação
            <textarea name="detalhes" rows="3"><?= crm_h($novo["detalhes"]) ?></textarea>
          </label>
          <button type="submit">Salvar contato</button>
        </form>
      </details>

      <?php if ($contatos): ?>
        <form class="crm-busca" id="crm-busca-form" action="#crm-lista">
          <label class="crm-busca__rotulo" for="crm-busca">Buscar na lista</label>
          <div class="crm-busca__linha">
            <input class="crm-busca__campo" type="search" id="crm-busca" name="q" placeholder="Ex.: nome, 3 quartos, mini cadastro, código 01" autocomplete="off" enterkeyhint="search">
            <button class="crm-busca__enviar" type="submit">Buscar</button>
            <button class="crm-busca__limpar" type="button" id="crm-busca-limpar">Limpar</button>
          </div>
          <p class="crm-busca__resumo" id="crm-busca-resumo" hidden></p>
        </form>
      <?php endif; ?>

      <?php if (!$contatos && $avisoBanco === ""): ?><p>Nenhum contato ainda.</p><?php endif; ?>
      <p class="crm-busca-vazio" id="crm-busca-vazio" hidden>Nenhum contato com essa busca.</p>
      <div class="crm-lista" id="crm-lista">
      <?php $ordemLista = 0; foreach ($contatos as $contato): ?>
        <?php $id = (int) $contato["id"]; $notas = $anotacoes[$id] ?? []; $ordemLista++; ?>
        <article class="crm-item" id="contato-<?= $id ?>" data-ordem="<?= $ordemLista ?>" data-busca="<?= crm_h(crm_texto_busca($contato, $notas)) ?>">
          <p class="crm-quando"><?= crm_h(crm_quando($contato["criado_em"])) ?></p>
          <h2><?= crm_h($contato["nome"]) ?></h2>
          <p><a href="tel:+<?= crm_h(preg_replace("/\D+/", "", $contato["telefone"])) ?>"><?= crm_h($contato["telefone"]) ?></a>
            · <a href="<?= crm_h(crm_whats($contato["telefone"])) ?>" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></p>
          <?php
            $rotuloTipo = crm_rotulo_tipo($contato["tipo"] ?? "");
            $codImovel = trim((string) ($contato["imovel_codigo"] ?? ""));
            $nomeImovel = trim((string) ($contato["imovel_rotulo"] ?? ""));
            $slugImovel = trim((string) ($contato["imovel_slug"] ?? ""));
            $linkImovel = crm_link_imovel($slugImovel);
          ?>
          <p><?= crm_h($contato["origem"]) ?><?php if ($rotuloTipo !== ""): ?> · <?= crm_h($rotuloTipo) ?><?php endif; ?></p>
          <?php if ($codImovel !== "" || $nomeImovel !== ""): ?>
            <p class="crm-imovel">
              Imóvel de interesse:
              <?php if ($codImovel !== ""): ?><strong>Cód. <?= crm_h($codImovel) ?></strong><?php endif; ?>
              <?php if ($nomeImovel !== ""): ?> — <?= crm_h($nomeImovel) ?><?php endif; ?>
              <?php if ($linkImovel !== ""): ?> · <a href="<?= crm_h($linkImovel) ?>" target="_blank" rel="noopener noreferrer">Ver no site</a><?php endif; ?>
            </p>
          <?php endif; ?>
          <?php if ((string) $contato["assunto"] !== ""): ?><p><?= nl2br(crm_h($contato["assunto"])) ?></p><?php endif; ?>
          <?php if ((string) $contato["detalhes"] !== "" && $contato["detalhes"] !== $contato["assunto"]): ?>
            <pre><?= crm_h($contato["detalhes"]) ?></pre>
          <?php endif; ?>

          <div class="crm-notas">
            <?php if ($notas): ?>
              <h3>Anotações</h3>
              <ul>
                <?php foreach ($notas as $nota): ?>
                  <li><span class="crm-quando"><?= crm_h(crm_quando($nota["criado_em"])) ?></span><?= nl2br(crm_h($nota["texto"])) ?></li>
                <?php endforeach; ?>
              </ul>
            <?php endif; ?>
            <details class="crm-anotar">
              <summary>Escrever anotação</summary>
              <form method="post">
                <input type="hidden" name="acao" value="anotar">
                <input type="hidden" name="token" value="<?= crm_h($token) ?>">
                <input type="hidden" name="contato" value="<?= $id ?>">
                <label>Anotação
                  <textarea name="texto" rows="3" maxlength="4000" required placeholder="Ex.: visitou a casa da Turmalina, achou o preço alto"></textarea>
                </label>
                <button type="submit">Salvar anotação</button>
              </form>
            </details>
          </div>
        </article>
      <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </main>
  <?php if ($entrou && $contatos): ?>
  <script>
  (function () {
    var campo = document.getElementById("crm-busca");
    var lista = document.getElementById("crm-lista");
    if (!campo || !lista) return;
    var todos = Array.prototype.slice.call(lista.querySelectorAll(".crm-item"));
    var resumo = document.getElementById("crm-busca-resumo");
    var vazio = document.getElementById("crm-busca-vazio");
    function norm(texto) {
      return String(texto || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
    }
    function palavras(texto) {
      return norm(texto).split(/\s+/).filter(Boolean);
    }
    function combina(alvo, termos, consultaInteira) {
      if (!termos.length) return true;
      if (consultaInteira && alvo.indexOf(consultaInteira) !== -1) return true;
      return termos.every(function (t) { return alvo.indexOf(t) !== -1; });
    }
    function porOrdem(a, b) {
      return Number(a.getAttribute("data-ordem") || 0) - Number(b.getAttribute("data-ordem") || 0);
    }
    function montarLista(itens) {
      while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
      }
      itens.slice().sort(porOrdem).forEach(function (item) {
        lista.appendChild(item);
      });
    }
    function mostrarTodos() {
      montarLista(todos);
      if (vazio) vazio.hidden = true;
      if (resumo) resumo.hidden = true;
    }
    function filtrar() {
      var consulta = norm(campo.value);
      var termos = palavras(campo.value);
      if (!termos.length) {
        mostrarTodos();
        return;
      }
      var encaixam = todos.filter(function (item) {
        var alvo = norm(item.getAttribute("data-busca") || "");
        return combina(alvo, termos, consulta);
      });
      montarLista(encaixam);
      if (vazio) vazio.hidden = encaixam.length > 0;
      if (resumo) {
        resumo.hidden = false;
        resumo.textContent = encaixam.length + " de " + todos.length + " contatos";
      }
    }
    var formulario = document.getElementById("crm-busca-form");
    if (formulario) {
      formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrar();
      });
    }
    var limpar = document.getElementById("crm-busca-limpar");
    if (limpar) {
      limpar.addEventListener("click", function () {
        campo.value = "";
        mostrarTodos();
        campo.focus();
      });
    }
  })();
  </script>
  <?php endif; ?>
</body>
</html>
