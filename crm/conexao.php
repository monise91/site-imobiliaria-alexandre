<?php
function crm_config()
{
    $arquivo = __DIR__ . "/config.php";
    if (!is_file($arquivo)) {
        return null;
    }
    $config = require $arquivo;
    if (!is_array($config) || $config["db_nome"] === "" || $config["db_usuario"] === "") {
        return null;
    }
    return $config;
}

function crm_corta($texto, $limite)
{
    if (function_exists("mb_substr")) {
        return mb_substr($texto, 0, $limite);
    }
    return substr($texto, 0, $limite);
}

function crm_agora()
{
    $agora = new DateTime("now", new DateTimeZone("America/Sao_Paulo"));
    return $agora->format("Y-m-d H:i:s");
}

function crm_url_painel($ancora = "")
{
    $dir = str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/crm"));
    $url = rtrim($dir, "/") . "/";
    if ($ancora !== "") {
        $url .= "#" . $ancora;
    }
    return $url;
}

function crm_pdo()
{
    $config = crm_config();
    if (!$config) {
        return null;
    }
    $dsn = "mysql:host=" . $config["db_host"] . ";dbname=" . $config["db_nome"] . ";charset=utf8mb4";
    return new PDO($dsn, $config["db_usuario"], $config["db_senha"], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
}

function crm_coluna_contatos(PDO $pdo, $nome, $definicao)
{
    $consulta = $pdo->prepare("SHOW COLUMNS FROM contatos LIKE :nome");
    $consulta->execute([":nome" => $nome]);
    if (!$consulta->fetch()) {
        $pdo->exec("ALTER TABLE contatos ADD COLUMN " . $nome . " " . $definicao);
    }
}

function crm_esquema_contatos(PDO $pdo)
{
    crm_coluna_contatos($pdo, "tipo", "VARCHAR(20) NOT NULL DEFAULT 'mini' AFTER origem");
    crm_coluna_contatos($pdo, "imovel_codigo", "VARCHAR(10) NOT NULL DEFAULT '' AFTER detalhes");
    crm_coluna_contatos($pdo, "imovel_rotulo", "VARCHAR(200) NOT NULL DEFAULT '' AFTER imovel_codigo");
    crm_coluna_contatos($pdo, "imovel_slug", "VARCHAR(80) NOT NULL DEFAULT '' AFTER imovel_rotulo");
}
