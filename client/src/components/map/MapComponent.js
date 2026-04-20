import React, { createRef, Component } from 'react';
import { connect } from 'react-redux';
import { MAP_FLY_ACTION } from '../../actions/constants';

/* global L */

var map = null;
var markersGroup = null;
var tileLayer = null;

class MapComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            matches: window.matchMedia("(min-width: 1000px)").matches
        }
    }
    mapElRef = createRef();

    componentDidMount() {
        if (typeof L === 'undefined') {
            console.error('Leaflet is not loaded from CDN');
            return;
        }

        if (map) {
            map.remove();
        }

        map = L.map(this.mapElRef.current).setView([20, 0], 2);

        this.updateTileLayer();
        markersGroup = L.layerGroup().addTo(map);
        this.fetchMarkers();
    }

    componentDidUpdate(prevProps) {
        if (prevProps.style !== this.props.style) {
            this.updateTileLayer();
        }
    }

    updateTileLayer = () => {
        if (!map) return;
        
        if (tileLayer) {
            map.removeLayer(tileLayer);
        }

        const mapStyleObj = this.props.style || {};
        const styleString = mapStyleObj.style || '';
        const isDark = styleString.toLowerCase().includes('dark');
        
        const url = isDark 
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
            
        const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

        tileLayer = L.tileLayer(url, { 
            attribution,
            maxZoom: 19
        }).addTo(map);
    }

    fetchMarkers = () => {
        fetch('http://localhost:9000/markers.geojson')
            .then(response => response.json())
            .then(data => {
                if (markersGroup) {
                    markersGroup.clearLayers();
                    data.forEach(feature => {
                        const [lng, lat] = feature.geometry.coordinates;
                        const props = feature.properties;
                        
                        const circle = L.circleMarker([lat, lng], {
                            radius: Math.min(Math.max(props.total_cases / 100000, 6), 30),
                            fillColor: "#FF9933",
                            color: "#FFF",
                            weight: 1,
                            opacity: 1,
                            fillOpacity: 0.7
                        });

                        const popupContent = `
                            <div style="font-family: 'Roboto', sans-serif; min-width: 150px;">
                                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                                    <img src="${props.flag}" style="width: 25px; height: 15px; border-radius: 2px; border: 1px solid #ccc;"/>
                                    <h4 style="margin: 0; color: #333;">${props.name}</h4>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #666;">Total:</span> <strong style="color: #000;">${props.confirmed.toLocaleString()}</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #666;">NRIs:</span> <strong style="color: #000;">${props.deaths.toLocaleString()}</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between;">
                                    <span style="color: #666;">PIOs:</span> <strong style="color: #000;">${props.recovered.toLocaleString()}</strong>
                                </div>
                            </div>
                        `;

                        circle.bindPopup(popupContent);
                        circle.addTo(markersGroup);
                    });
                }
            })
            .catch(err => console.error('Error fetching markers:', err));
    }

    render() {
        const actionProp = this.props.action || {};
        const action = actionProp.action || '';
        
        const statisticsProp = this.props.countryStatistics || {};
        const statistics = statisticsProp.statistics || {};

        if (map !== null && action === MAP_FLY_ACTION) {
            if (statistics.item !== undefined) {
                const [lng, lat] = statistics.item;
                map.flyTo([lat, lng], 5, {
                    duration: 1.5
                });
            }
        }

        return (
            <div className="mapbox-container" style={{ zIndex: 0 }}>
                <div id="map" className="mapBox" ref={this.mapElRef} style={{ width: '100%', height: '100%', background: '#f0f0f0' }} />
            </div>
        );
    }
}

const stateProps = state => ({
    countryStatistics: state.countryStatistics,
    style: state.style,
    action: state.action
});

export default connect(stateProps, null)(MapComponent);
