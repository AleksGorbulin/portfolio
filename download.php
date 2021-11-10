<?php
$file_url = 'Aleks_Gorbulin.docx';
header('Content-Type: application/docx');
header("Content-disposition: attachment; filename=\"" . 'Aleks_Gorbulins_Resume.docx' . "\""); 
readfile($file_url);
?>