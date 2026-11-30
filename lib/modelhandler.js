const requestHandler	= require('./requesthandler');
const fileHandler		= require('./filehandler');
const user				= require('./user');
const Status 		= require("./status");
const status				= new Status();
var constants 				= require("./constants");
var config 			= require('config');
const Configstore = require('configstore');
const conf 			= new Configstore(constants.HARBORMASTER);
var util 					= require('util');
const fs 					= require('fs');
const Limiter 		= require('./limiter');

module.exports = {

	list: (filter, category, industry) => {
		return new Promise(function(resolve, reject) {
			const endpoint = 'marketplaceModelsView';
			const limiter 			= new Limiter();
			limiter.addFilter( "deleted", false );

			var body = {
				category: category,
				industry: industry,
				limiter: limiter
			}

			if ( filter != undefined )
				body.criteria = filter;

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( err );
		    	}else {
		    		resolve( data );
		    	}
			}, 'Retrieving list of models...');
		});
	},

    categories: () => {
		return new Promise(function(resolve, reject) {
			const endpoint = 'domainModelCategories';
			const limiter 			= new Limiter();
			limiter.addFilter( "deleted", false );

			var body = {limiter:limiter};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( err );
		    	}else {
		    		resolve( data );
		    	}
			});
		}, 'Retrieving domain model categories...');
    },

    industries: () => {
		return new Promise(function(resolve, reject) {
			const endpoint = 'domainModelIndustries';
			const limiter = new Limiter();
			limiter.addFilter( "deleted", false );

			var body = {limiter:limiter};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( err );
		    	}else {
		    		resolve( data );
		    	}
			});
		}, 'Retrieving domain model industries...');
    },


	profile: (name) => {
		return new Promise(function(resolve, reject) {
			const endpoint  = 'findModel';
			const body = {
				name: name
			};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( err );
		    	}else {
		    		resolve( data );
		    	}
			});
		}, 'Retrieving profile for domain model ' + name + '...');
	},

	delete: (name) => {
		return new Promise(function(resolve, reject) {
			const endpoint  = 'deleteModel';
			const body = {
				name: name
			};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
					reject( err );
				}else {
					resolve( data );
				}
			});
		}, 'Deleting domain model ' + name + '...');
	},

	upload: (modelName, filePath ) => {
		return new Promise(function(resolve, reject) {

			const yaml = fs.readFileSync(filePath, 'utf8');

			const endpoint = "uploadRawModelContent";
			const body = {
				modelContent: yaml,
				name: modelName
			};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if (err) {
					reject(err);
				} else {
					resolve(data);
				}
			});
		}, 'Uploading domain model file ' + filePath + ' as ' + modelName +  '...');
	},

	download: (name) => {
		return new Promise(function(resolve, reject) {
			const endpoint  = 'downloadModel';
			const body = {
				name: name
			};

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
					reject( err );
				}else {
					resolve( data );
				}
			});
		}, 'Downloading domain model ' + name + '...');
	},

	validate: (filePath) => {
		return new Promise(function(resolve, reject) {
			const yaml = fs.readFileSync(filePath, 'utf8');

			const endpoint = "validateAndSaveYAML";
			const body = {
				yamlContent: yaml,
				saveFlag: false
			}

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
					reject( err );
				}else {
					resolve( data );
				}
			}, false);
		}, 'Validating domain model ' + filePath + '...');
	}

}
