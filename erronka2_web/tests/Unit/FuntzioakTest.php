<?php

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

// includes/funtzioak.php fitxategiko funtzioen proba unitarioak (datu-baserik gabe).
final class FuntzioakTest extends TestCase
{
    protected function setUp(): void
    {
        $_SESSION = [];
        $_GET = [];
        $_POST = [];
    }

    // --- XSS: HTML ihesa ---

    public static function iheseko_kasuak(): array
    {
        return [
            'script etiketa'  => ['<script>alert(1)</script>', '&lt;script&gt;alert(1)&lt;/script&gt;'],
            'komatxo bikoitza' => ['" onmouseover="x', '&quot; onmouseover=&quot;x'],
            'komatxo bakuna'  => ["' onfocus='x", '&#039; onfocus=&#039;x'],
            'ampersand'       => ['a & b', 'a &amp; b'],
            'zenbakia'        => [42, '42'],
            'null'            => [null, ''],
            'testu arrunta'   => ['Gaileta goxoak', 'Gaileta goxoak'],
        ];
    }

    #[DataProvider('iheseko_kasuak')]
    public function test_e_karaktere_arriskutsuei_ihes_egiten_die(mixed $sarrera, string $espero): void
    {
        $this->assertSame($espero, e($sarrera));
    }

    // --- Prezioen formatua ---

    public function test_prezioa_euroko_formatuan(): void
    {
        $this->assertSame("1.234,50\u{00A0}€", prezioa(1234.5));
        $this->assertSame("3,00\u{00A0}€", prezioa('3'));
        $this->assertSame("0,00\u{00A0}€", prezioa(null));
    }

    // --- Saioa eta rolak ---

    public function test_saioa_du_erabiltzailerik_gabe_false(): void
    {
        $this->assertFalse(saioa_du());
        $_SESSION['username'] = 'ane';
        $this->assertTrue(saioa_du());
    }

    public function test_admin_da_rolaren_arabera(): void
    {
        $this->assertFalse(admin_da());
        $_SESSION['rola'] = 'user';
        $this->assertFalse(admin_da());
        $_SESSION['rola'] = 'admin';
        $this->assertTrue(admin_da());
    }

    // --- Sarreren garbiketa (array injekzioa) ---

    public function test_sarrerak_garbitu_arrayak_kentzen_ditu(): void
    {
        $_GET = ['action' => 'main', 'keyword' => ['x' => 'y']];
        $_POST = ['username' => 'ane', 'password' => ['a', 'b'], 'data' => ['izena' => 'Ane', 'txarra' => ['z']]];

        sarrerak_garbitu();

        $this->assertSame(['action' => 'main'], $_GET);
        $this->assertSame('ane', $_POST['username']);
        $this->assertArrayNotHasKey('password', $_POST);
        $this->assertSame(['izena' => 'Ane'], $_POST['data']);
    }

    // --- CSRF ---

    public function test_csrf_token_ausazkoa_eta_egonkorra(): void
    {
        $token = csrf_token();
        $this->assertMatchesRegularExpression('/^[0-9a-f]{64}$/', $token);
        $this->assertSame($token, csrf_token(), 'Saio berean token bera itzuli behar du');

        $_SESSION = [];
        $this->assertNotSame($token, csrf_token(), 'Saio berri batek token berria izan behar du');
    }

    public function test_csrf_eremua_ezkutuko_input_bat(): void
    {
        $eremua = csrf_eremua();
        $this->assertStringContainsString('type="hidden"', $eremua);
        $this->assertStringContainsString('name="csrf"', $eremua);
        $this->assertStringContainsString(csrf_token(), $eremua);
    }

    public function test_csrf_egiaztatu_token_zuzenarekin_jarraitzen_du(): void
    {
        $_POST['csrf'] = csrf_token();
        csrf_egiaztatu(); // Okerra balitz, exit() egingo luke eta proba ez litzateke amaituko
        $this->addToAssertionCount(1);
    }

    // --- Pasahitzak ---

    public function test_pasahitza_hasheatu_gatz_ausazkoarekin(): void
    {
        $h1 = pasahitza_hasheatu('Gaileta#2026');
        $h2 = pasahitza_hasheatu('Gaileta#2026');

        $this->assertNotSame('Gaileta#2026', $h1);
        $this->assertNotSame($h1, $h2, 'Hash bakoitzak gatz desberdina izan behar du');
        $this->assertTrue(password_verify('Gaileta#2026', $h1));
        $this->assertStringStartsWith('$2y$', $h1, 'bcrypt erabili behar da');
    }

    public function test_pasahitz_aztarna_sha256_deterministikoa(): void
    {
        $hash = pasahitza_hasheatu('proba');
        $this->assertSame(hash('sha256', $hash), pasahitz_aztarna($hash));
        $this->assertMatchesRegularExpression('/^[0-9a-f]{64}$/', pasahitz_aztarna($hash));
        $this->assertStringNotContainsString($hash, pasahitz_aztarna($hash));
    }

    public function test_pasahitza_egiaztatu_zuzena_bcrypt(): void
    {
        $hash = pasahitza_hasheatu('Gaileta#2026');
        // Hash-a eguneratuta dago: ez da datu-basera idazten, beraz konexiorik ez da behar
        $this->assertSame($hash, pasahitza_egiaztatu(null, 'ane', 'Gaileta#2026', $hash));
    }

    public function test_pasahitza_egiaztatu_okerra_null(): void
    {
        $this->assertNull(pasahitza_egiaztatu(null, 'ane', 'okerra', pasahitza_hasheatu('Gaileta#2026')));
        $this->assertNull(pasahitza_egiaztatu(null, 'ane', 'okerra', md5('Gaileta#2026')), 'MD5 zaharra ere egiaztatu behar da');
        $this->assertNull(pasahitza_egiaztatu(null, 'ane', '', ''));
    }

    // --- Irudien igoera ---

    public function test_irudia_igo_fitxategirik_gabe(): void
    {
        $errorea = 'x';
        $this->assertNull(irudia_igo(null, sys_get_temp_dir(), $errorea));
        $this->assertSame('', $errorea);

        $this->assertNull(irudia_igo(['error' => UPLOAD_ERR_NO_FILE], sys_get_temp_dir(), $errorea));
        $this->assertSame('', $errorea);
    }

    public function test_irudia_igo_handiegia_baztertzen_du(): void
    {
        $fitx = ['name' => 'a.png', 'tmp_name' => '', 'error' => UPLOAD_ERR_OK, 'size' => IRUDI_MAX + 1];
        $this->assertNull(irudia_igo($fitx, sys_get_temp_dir(), $errorea));
        $this->assertStringContainsString('2 MB', $errorea);
    }

    public function test_irudia_igo_php_fitxategia_baztertzen_du(): void
    {
        $tmp = tempnam(sys_get_temp_dir(), 'igo');
        file_put_contents($tmp, '<?php system($_GET["c"]); ?>');

        foreach (['shell.php', 'shell.png', 'shell.php.jpg'] as $izena) {
            $fitx = ['name' => $izena, 'tmp_name' => $tmp, 'error' => UPLOAD_ERR_OK, 'size' => filesize($tmp)];
            $this->assertNull(irudia_igo($fitx, sys_get_temp_dir(), $errorea), $izena);
            $this->assertStringContainsString('formatuan', $errorea, $izena);
        }
        unlink($tmp);
    }

    public function test_irudia_igo_irudi_zuzena_balidazioa_gainditzen_du(): void
    {
        $fitx = ['name' => 'logo.png', 'tmp_name' => __DIR__ . '/../../logo.png', 'error' => UPLOAD_ERR_OK, 'size' => 1000];
        // Balidazioa gainditzen du; move_uploaded_file-k huts egiten du HTTP bidez igo ez delako
        $this->assertNull(irudia_igo($fitx, sys_get_temp_dir(), $errorea));
        $this->assertSame('Ezin izan da irudia gorde.', $errorea);
    }

    // --- Segurtasun-konstanteak ---

    public function test_segurtasun_konstanteak(): void
    {
        $this->assertSame(2 * 1024 * 1024, IRUDI_MAX);
        $this->assertGreaterThanOrEqual(8, PASAHITZ_MIN);
        $this->assertLessThanOrEqual(SAIO_GEHIENEZ, SAIO_INAKTIBITATEA);
        $this->assertArrayNotHasKey('php', IRUDI_MOTAK);
        $this->assertArrayNotHasKey('svg', IRUDI_MOTAK);
    }
}
