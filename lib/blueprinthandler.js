const requestHandler	= require('./requesthandler');
const fileHandler		= require('./filehandler');
var constants 				= require("./constants");
const Status 		= require("./status");
const status				= new Status();
const user				= require('./user');
var config 			= require('config');
const Configstore = require('configstore');
var util 					= require('util');
const Limiter = require("./limiter");
const conf 			= new Configstore(constants.HARBORMASTER);

module.exports = {

	list: (filter, category) => {

		return new Promise(function(resolve, reject) {

			const endpoint = 'marketplaceBlueprintsView';
			const body = {
				category: category,
				deleted: false
			}

			if ( filter != undefined )
				body.criteria = filter;

			const limiter 			= new Limiter();
			limiter.addFilter( "deleted", false );
			limiter.addFilter( "published", true);
			limiter.addFilter( "type", "com.harbormaster.entity.enumerator.BlueprintType.FirstClass" );

			body.limiter = limiter;

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
		    	if ( err ) {
		    		reject( status.error(err,
		    						util.format(constants.COMMAND_ERROR, constants.BLUEPRINT_LIST_REQUEST_MSG) ));
		    	} else {
		    		resolve( data );
		    	}
			});
		}, 'Retrieving list of blueprints...');
	},

	options: (name) => {

		return new Promise(function(resolve, reject) {

			const endpoint  = 'blueprintOptionsView';
			const limiter	= new Limiter();
			limiter.addFilter( "name", "'" + name + "'");
			const body = { limiter:limiter }

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( status.error(err,
    						util.format(constants.COMMAND_ERROR, constants.BLUEPRINT_OPTIONS) ));
				} else {
					resolve(data);
				}
			});
		}, 'Retrieving input options for blueprint ' + name + '...');
	},

	profile: (name) => {

		return new Promise(function(resolve, reject) {
			const endpoint  	= 'blueprintProfileView';
			const limiter	= new Limiter();
			limiter.addFilter( "name", "'" + name + "'");
			const body = { limiter:limiter }

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
		    		reject( status.error(err,
							util.format(constants.COMMAND_ERROR, constants.BLUEPRINT_PROFILE_REQUEST_MSG) ));
		    	}else {
		    		resolve( data );
		    	}
			});
		}, 'Retrieving profile for domain model ' + name + '...');
	}

}
