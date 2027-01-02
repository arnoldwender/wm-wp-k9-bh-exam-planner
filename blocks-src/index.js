/**
 * Gutenberg block editor source for wm-k9-bh-exam-planner.
 *
 * Uses WordPress core globals — zero external CDN or npm build dependencies.
 */
( function ( wp ) {
	'use strict';

	var registerBlockType = wp.blocks.registerBlockType;
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var __ = wp.i18n.__;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var ServerSideRender = wp.serverSideRender;

	registerBlockType( 'wm/k9-zulassungscheck', {
		title: __( 'BH/VT Zulassungs-Vorabprüfung', 'wm-k9-bh-exam-planner' ),
		description: __( 'Vorabprüfung für Alter, 15-stelligen Transpondercode und Sachkundenachweis (BH/VT).', 'wm-k9-bh-exam-planner' ),
		category: 'widgets',
		icon: 'pets',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/k9-zulassungscheck', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/k9-richterbogen', {
		title: __( 'BH/VT Punkterechner', 'wm-k9-bh-exam-planner' ),
		description: __( 'Punkterechner für Teil A (Unterordnung) kombiniert mit Teil B (Verkehrsteil).', 'wm-k9-bh-exam-planner' ),
		category: 'widgets',
		icon: 'clipboard',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/k9-richterbogen', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );
} )( window.wp );
