//adaped from https://gitlab.com/Petschko/RPG-Maker-MV-Decrypter/-/blob/master/scripts/Decrypter.js
//MIT License https://gitlab.com/Petschko/RPG-Maker-MV-Decrypter/-/blob/master/licence

const pngHeaderBytes = '89 50 4E 47 0D 0A 1A 0A 00 00 00 0D 49 48 44 52'

function restorePngHeader(arrayBuffer) {
	if(! arrayBuffer)
		throw new ErrorException("provided file is not an rpgmaker image whatthefuck...", 1);

	var headerLen = 16;
	var pngStartHeader = getNormalPNGHeader(headerLen);

	// Make sure that to long header values get the correct one
	headerLen = pngStartHeader.length;

	// Remove Fake-Header and encrypted Bytes
	arrayBuffer = arrayBuffer.slice(headerLen * 2, arrayBuffer.byteLength);

	// Merge the file-content with the header
	var tmpInt8Arr = new Uint8Array(arrayBuffer.byteLength + headerLen);
	tmpInt8Arr.set(pngStartHeader, 0);
	tmpInt8Arr.set(new Uint8Array(arrayBuffer), headerLen);

	return tmpInt8Arr.buffer;
};

function getNormalPNGHeader(headerLen) {
	var headerToRestore = pngHeaderBytes.split(' ');

	// Header can't be longer than restore string
	if(headerLen > headerToRestore.length)
		headerLen = headerToRestore.length;

	var restoredHeader = new Uint8Array(headerLen);

	for(var i = 0; i < headerLen; i++)
		restoredHeader[i] = parseInt('0x' + headerToRestore[i], 16);

	return restoredHeader;
}