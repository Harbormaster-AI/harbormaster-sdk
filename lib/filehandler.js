var constants 			= require("./constants");
var fileHandler			= require('./filehandler');
var fs 					= require('fs');
var config 				= require('config');
const Configstore 		= require('configstore');
const conf 				= new Configstore(constants.HARBORMASTER);
var util 				= require('util');
var request 			= require('request');
var path 				= require('path');

fileHandler = module.exports = {

	loadYMLToJSON: (ymlFilePath, callback) => {
		const yaml = require('js-yaml');
		const fs = require('fs');
		try {
		    const yml = yaml.safeLoad(fs.readFileSync(ymlFilePath, 'utf8'));
		    callback(null, yml);
 		} catch (e) {
			console.log("ymlFilePath=" + ymlFilePath + ", " + e);
		    callback(e, null)
		}
	},
	
	loadFileToJSON: (jsonFilePath, callback ) => {
		const fs = require('fs');
		try {
			const json = JSON.parse( fs.readFileSync( jsonFilePath ) );
			callback(null, json);
		} catch (e) {
			console.log('Failure in loadFileToJSON' + e);
		    callback(e, null)
		}
	}
}
