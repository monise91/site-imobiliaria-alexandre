<?php
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["ok" => false]);
    exit;
}

$bruto = file_get_contents("php://input");
$dados = json_decode($bruto, true);
if (!is_array($dados)) {
    http_response_code(400);
    echo json_encode(["ok" => false]);
    exit;
}

if (!empty($dados["empresa"])) {
    echo json_encode(["ok" => true]);
    exit;
}

$nome = trim((string) ($dados["nome"] ?? ""));
$telefone = trim((string) ($dados["telefone"] ?? ""));
$origem = trim((string) ($dados["origem"] ?? ""));
$tipo = trim((string) ($dados["tipo"] ?? ""));
$assunto = trim((string) ($dados["assunto"] ?? ""));
$pagina = trim((string) ($dados["pagina"] ?? ""));
$detalhes = trim((string) ($dados["detalhes"] ?? ""));
$imovelCodigo = preg_replace("/\D+/", "", (string) ($dados["imovel_codigo"] ?? ""));
$imovelRotulo = trim((string) ($dados["imovel_rotulo"] ?? ""));
$imovelSlug = trim((string) ($dados["imovel_slug"] ?? ""));
$digitos = preg_replace("/\D+/", "", $telefone);

if ($nome === "" || strlen($nome) > 120 || strlen($digitos) < 10 || strlen($digitos) > 13) {
    http_response_code(400);
    echo json_encode(["ok" => false, "erro" => "Informe nome e telefone."]);
    exit;
}

if ($origem !== "Formulário" && $origem !== "WhatsApp") {
    $origem = "WhatsApp";
}

if ($tipo !== "formulario" && $tipo !== "mini") {
    $tipo = $origem === "Formulário" ? "formulario" : "mini";
}

if ($tipo === "formulario") {
    $imovelCodigo = "";
    $imovelRotulo = "";
    $imovelSlug = "";
}

require __DIR__ . "/conexao.php";
$pdo = crm_pdo();
if (!$pdo) {
    http_response_code(503);
    echo json_encode(["ok" => false, "erro" => "O cadastro ainda não está ligado."]);
    exit;
}

try {
    crm_esquema_contatos($pdo);
} catch (Exception $falha) {
    http_response_code(503);
    echo json_encode(["ok" => false, "erro" => "Não foi possível preparar o banco."]);
    exit;
}

$fuso = new DateTimeZone("America/Sao_Paulo");
$agora = new DateTime("now", $fuso);

$inserir = $pdo->prepare(
    "INSERT INTO contatos (criado_em, nome, telefone, origem, tipo, assunto, pagina, detalhes, imovel_codigo, imovel_rotulo, imovel_slug)
     VALUES (:criado_em, :nome, :telefone, :origem, :tipo, :assunto, :pagina, :detalhes, :imovel_codigo, :imovel_rotulo, :imovel_slug)"
);
$inserir->execute([
    ":criado_em" => $agora->format("Y-m-d H:i:s"),
    ":nome" => $nome,
    ":telefone" => $telefone,
    ":origem" => $origem,
    ":tipo" => $tipo,
    ":assunto" => crm_corta($assunto, 800),
    ":pagina" => crm_corta($pagina, 500),
    ":detalhes" => crm_corta($detalhes, 8000),
    ":imovel_codigo" => crm_corta($imovelCodigo, 10),
    ":imovel_rotulo" => crm_corta($imovelRotulo, 200),
    ":imovel_slug" => crm_corta(preg_replace("/[^a-z0-9\-]/i", "", $imovelSlug), 80)
]);

echo json_encode(["ok" => true]);