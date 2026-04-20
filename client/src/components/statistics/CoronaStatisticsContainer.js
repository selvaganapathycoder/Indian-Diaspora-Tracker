import React, { Component } from 'react';
import { connect } from 'react-redux';
import NumberFormat from 'react-number-format';
import { OrbitSpinner } from 'react-epic-spinners';
import FlatList from 'flatlist-react';

import { fetchCoronaStatistics, showCountryStatistics, setMapStyle, setAction } from '../../actions';
import { MAP_STYLE_ACTION, MAP_FLY_ACTION } from '../../actions/constants';

class CoronaStatisticsContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: false,
      isAboutModal: false,
      isBlogModal: false,
      isSelected: -1,
      tabMenuSelect: 1,
      tabSelectedtPos: -1,
      statistics: [],
      matches: window.matchMedia("(min-width: 1000px)").matches
    }
    this.filter_statistics = [];
  }

  componentDidMount() {
    this.props.fetchCoronaStatistics();
  }

  showCountryStatistics = (item, index) => {
    if (this.state.matches) {
      this.setState({
        isSelected: index
      })
    } else {
      this.setState({
        isSelected: index,
        tabSelectedtPos: 2,
        tabMenuSelect: 2
      })
    }
    this.props.setAction(MAP_FLY_ACTION);
    this.props.showCountryStatistics(item.coordinates)
  }

  onTabSelection = (index) => {
    if (index === 3) {
      this.setState({
        tabSelectedtPos: index,
        tabMenuSelect: index,
        isAboutModal: true
      })
    } else {
      this.setState({
        tabSelectedtPos: index,
        tabMenuSelect: index,
        isAboutModal: false
      })
    }
  }

  onSetMapStyle = (mapStyle) => {
    this.props.setAction(MAP_STYLE_ACTION);
    this.props.setMapStyle(mapStyle);
  }

  onSetAboutModal = (isShown) => {
    this.setState({
      isAboutModal: isShown
    })
  }

  onSetBlogModal = (isShown) => {
    this.setState({
      isBlogModal: isShown
    })
  }

  renderItem = (item, index) => {

    return (
      <div key={item.country} className={'country-statistics-container'}>
        <div className={this.state.isSelected === index ? 'country-selected-list-container' : 'country-list-container'} onClick={this.showCountryStatistics.bind(this, item, index)}>
          <div className={'country-name-container'}>
            <img 
              src={item.flag} 
              alt={item.country} 
              className={'country-flag'} 
              onError={(e) => { e.target.onerror = null; e.target.src="https://www.gstatic.com/images/icons/material/system/2x/public_black_24dp.png"}} 
            />
            <span className={'country-name-txt'}>{item.country === 'US' ? 'United States' : item.country}</span>
          </div>
          <div className={'country-statistics-container'}>
            <NumberFormat
              className={'country-statistics-txt'}
              value={item.confirmed}
              displayType={'text'}
              thousandSeparator={true}
            />
            <span className={'country-statistics-label-txt'}>TOTAL</span>
          </div>
          <div className={'country-statistics-container'}>
            <NumberFormat
              className={'country-statistics-txt'}
              value={item.deaths}
              displayType={'text'}
              thousandSeparator={true}
            />
            <span className={'country-statistics-label-txt'}>NRIs</span>
          </div>
          <div className={'country-statistics-container'}>
            <NumberFormat
              className={'country-statistics-txt'}
              value={item.recovered}
              displayType={'text'}
              thousandSeparator={true}
            />
            <span className={'country-statistics-label-txt'}>PIOs</span>
          </div>
        </div>
      </div>
    )
  }

  searchCountry = (event) => {
    let keyword = event.target.value;
    const newData = this.filter_statistics.filter(item => {
      const itemData = `${item.country.toUpperCase()}`;
      const textData = keyword.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    this.setState({
      statistics: newData
    });
  }

  renderStatistics = () => {
    const { results } = this.props.statistics;
    if (results !== undefined) {
      const { 
        total_confirmed: totalConfirmed, 
        total_deaths: totalDeaths, 
        total_recovered: totalRecovered, 
        last_date_updated: date, 
        country_statistics 
      } = results;
      
      if (country_statistics !== undefined && this.filter_statistics.length === 0) {
        this.filter_statistics = country_statistics;
        this.setState({
          isLoading: true,
          statistics: country_statistics
        })
      }

      return (
        <div className={'list-container'}>
          <div className={'header-container'}>
            <div className={'logo-container'} style={{textAlign: 'center', marginBottom: '10px'}}>
              <img src="/logo_diaspora.png" alt="Logo" style={{height: '60px'}} />
            </div>
            <div className={'covid-label-container'}>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <img src="https://flagcdn.com/w40/in.png" alt="India" style={{height: '20px', borderRadius: '2px'}} />
                <p className={'covid-label'}>Indian Diaspora Tracker</p>
              </div>
              <p className={'covid-desc-txt'}>
                The Indian diaspora is one of the most vibrant and largest globally, consisting of Non-Resident Indians (NRIs) and Persons of Indian Origin (PIOs). According to the Ministry of External Affairs, around&nbsp;
                <NumberFormat
                  className={'total-confirmed-count'}
                  value={totalConfirmed}
                  displayType={'text'}
                  thousandSeparator={true}
                />&nbsp;Indian people live across various countries worldwide, contributing significantly to their host nations' economies and cultures.
              </p>
              <p className={'covid-desc-txt'}>
                This dashboard tracks the distribution of Indians globally, showcasing the strength and reach of the Indian community.
              </p>
              <p className={'covid-desc-txt'}>
                Data is sourced from Ministry of External Affairs (MEA) and various diaspora reports.
              </p>
            </div>
            <div className={'covid-date-container'}>
              <span className={'covid-timeline-label'}>Last Updated:</span>
              <span className={'covid-timeline'}>{date}</span>
            </div>
            <div className={'total-statistics-container'}>
              <div className={'total-death-recovery-container'}>
                <div className={'dr-container'}>
                  <NumberFormat
                    className={'total-confirmed-count'}
                    value={totalConfirmed}
                    displayType={'text'}
                    thousandSeparator={true}
                  />
                  <span className={'dr-confirmed-label'}>TOTAL</span>
                </div>
                <div className={'dr-container'}>
                  <NumberFormat
                    className={'total-deaths-count'}
                    value={totalDeaths}
                    displayType={'text'}
                    thousandSeparator={true}
                  />
                  <span className={'dr-deaths-label'}>NRIs</span>
                </div>
                <div className={'dr-container'}>
                  <NumberFormat
                    className={'total-recovered-count'}
                    value={totalRecovered}
                    displayType={'text'}
                    thousandSeparator={true}
                  />
                  <span className={'dr-recovered-label'}>PIOs</span>
                </div>
              </div>
            </div>
          </div>
          <div className={'header-bottom-line'}></div>
          <div className={'search-container'}>
            <div className={'search-input-border'} style={{ boxShadow: '0 2px 5px rgba(0,0,0,0.05)', backgroundColor: '#f9f9f9' }}>
              <img src={"https://www.gstatic.com/images/icons/material/system/2x/search_black_24dp.png"} alt="Search" className={'search-icon'} style={{height: '20px', width: '20px', opacity: 0.6}}/>
              <input type="text" className={'search-input-text'} placeholder="Search Indian diaspora by country..." onChange={(e) => this.searchCountry(e)} />
            </div>
          </div>
          <div className={'counrty-statistics-list-container'}>
            {this.state.isLoading && this.state.statistics && this.state.statistics.length > 0 ?
              <FlatList
                list={this.state.statistics}
                renderItem={this.renderItem}
                extraData={this.state}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
              />
              :
              <div className={!this.state.isLoading ? 'progress-loading-container' : 'progress-loading-container-hide'}>
                <OrbitSpinner
                  color="black"
                  size={60} />
                <p className={'please-wait-text'}>Please wait...</p>
              </div>
            }
          </div>
        </div>
      )
    }
  }

  render() {
    return (
      <div className={'corona-parent-container'}>
        <div className={'header-menu-container'}>
          <span className={'header-label'} onClick={this.onSetBlogModal.bind(this, true)}>Insights</span>
          <span className={'header-label'} onClick={this.onSetAboutModal.bind(this, true)}>About</span>
        </div>
        {this.state.isBlogModal ?
          <div className={'about-parent-container'}>
            <div className={'about-overlay-container'} onClick={this.onSetBlogModal.bind(this, false)}></div>
            <div className={'about-modal-container'} style={{height: '80vh', overflowY: 'auto'}}>
              <div className={'about-modal-header'}>
                <p className={'about-modal-label'}>Indian Diaspora: Global Impact & Insights</p>
                <img src={"https://www.gstatic.com/images/icons/material/system/2x/close_black_24dp.png"} className={'about-modal-close-icon'} alt="Close" onClick={this.onSetBlogModal.bind(this, false)} style={{height: '24px', width: '24px', cursor: 'pointer'}} />
              </div>
              <div className={'about-modal-desc-container'} style={{padding: '20px'}}>
                <h2 style={{color: '#FF9933'}}>The Rising Global Influence of the Indian Diaspora</h2>
                <p className={'about-modal-description'} style={{fontSize: '1.1rem', marginBottom: '15px'}}>
                  With over 32 million people living outside their home country, the Indian diaspora represents the world's largest dispersed community. This "mini-India" spread across continents is not just a demographic fact but a massive economic and cultural force.
                </p>
                
                <h3 style={{color: '#138808'}}>Economic Powerhouse</h3>
                <p className={'about-modal-description'}>
                  India remains the top recipient of remittances globally. In 2023 alone, the diaspora sent back over $100 billion, contributing significantly to India's foreign exchange reserves and rural development.
                </p>
                
                <h3 style={{color: '#138808'}}>The Tech & Leadership Boom</h3>
                <p className={'about-modal-description'}>
                  From Silicon Valley to Fortune 500 boardrooms, Indians are at the helm. Leaders like Satya Nadella (Microsoft), Sundar Pichai (Google), and Shantanu Narayen (Adobe) highlight the academic and professional excellence inherent in the community.
                </p>
                
                <h3 style={{color: '#138808'}}>Cultural Synthesis</h3>
                <p className={'about-modal-description'}>
                  Whether it's the celebration of Diwali at the White House or the global popularity of Bollywood and Yoga, the diaspora acts as a bridge between India and the world, fostering a unique cultural synthesis.
                </p>
                
                <blockquote style={{borderLeft: '4px solid #FF9933', paddingLeft: '15px', fontStyle: 'italic', margin: '20px 0'}}>
                  "The Indian diaspora has not only integrated into their host societies but has often led them toward innovation and prosperity."
                </blockquote>
              </div>
            </div>
          </div>
          : null}
        {this.state.isAboutModal ?
          <div className={'about-parent-container'}>
            <div className={'about-overlay-container'} onClick={this.onSetAboutModal.bind(this, false)}></div>
            <div className={'about-modal-container'}>
              <div className={'about-modal-header'}>
                <p className={'about-modal-label'}>About</p>
                <img src={"https://www.gstatic.com/images/icons/material/system/2x/close_black_24dp.png"} className={'about-modal-close-icon'} alt="Close" onClick={this.onSetAboutModal.bind(this, false)} style={{height: '24px', width: '24px', cursor: 'pointer'}} />
              </div>
              <div className={'about-modal-desc-container'}>
                <p className={'about-modal-description'}>
                  The goal of this application is to visualize the distribution of the Indian diaspora across the globe. It tracks the number of Non-Resident Indians (NRIs) and Persons of Indian Origin (PIOs) in different countries.
                </p>
                <p className={'about-modal-description'}>
                  Indians have built strong communities worldwide, contributing to technology, medicine, business, and culture. This tracker helps understand where they are located.
                </p>
              </div>
              <p className={'developer-info-label'}>Website Design & Developed by</p>
              <div className={'developer-info-container'}>
                <div className={'developer-profile-container'}>
                   <div style={{height: '50px', width: '50px', borderRadius: '50%', backgroundColor: '#FF9933', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold'}}>I</div>
                </div>
                <div className={'developer-name-container'}>
                  <span className={'developer-name'}>Indian Diaspora Community</span>
                  <span className={'developer-website'}>Global Network</span>
                </div>
              </div>
            </div>
          </div>
          : null}
        <div className={this.state.isAboutModal && !this.state.matches?'tooltip-container-hide':'tooltip-container'} style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px' }}>
          <div className={'map-style-dark-img'} style={{backgroundColor: '#1a1a1a', padding: '8px 15px', borderRadius: '6px', color: 'white', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #333', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.3)'}} onClick={this.onSetMapStyle.bind(this, 'mapbox://styles/mapbox/dark-v10')}>🌙 DARK</div>
          <div className={'map-style-light-img'} style={{backgroundColor: '#ffffff', padding: '8px 15px', borderRadius: '6px', color: 'black', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #ddd', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}} onClick={this.onSetMapStyle.bind(this, 'mapbox://styles/mapbox/light-v10')}>☀️ LIGHT</div>
        </div>
        <div className={this.state.tabSelectedtPos === 1 || this.state.tabSelectedtPos === 3 ? 'map-box-container-hide' : 'map-box-container'}></div>
        <div className={this.state.tabSelectedtPos === 2 || this.state.tabSelectedtPos === 3 ? 'parent-container-hide' : 'parent-container'}>
          {this.renderStatistics()}
        </div>
        <div className={'bottom-tab-menu-container'}>
          <div className={this.state.tabMenuSelect === 1 ? 'total-cases-selected-tab-menu-container' : 'total-cases-tab-menu-container'} onClick={this.onTabSelection.bind(this, 1)}>
            <div style={{fontSize: '20px', marginBottom: '2px'}}>{this.state.tabMenuSelect === 1 ? '📊' : '📈'}</div>
            <span className={this.state.tabMenuSelect === 1 ? 'total-cases-selected-label' : 'total-cases-label'}>Total Stats</span>
          </div>
          <div className={this.state.tabMenuSelect === 2 ? 'map-selected-tab-menu-container' : 'map-tab-menu-container'} onClick={this.onTabSelection.bind(this, 2)}>
            <div style={{fontSize: '20px', marginBottom: '2px'}}>{this.state.tabMenuSelect === 2 ? '🗺️' : '🌍'}</div>
            <span className={this.state.tabMenuSelect === 2 ? 'map-selected-label' : 'map-label'}>Map View</span>
          </div>
          <div className={this.state.tabMenuSelect === 3 ? 'about-selected-tab-menu-container' : 'about-tab-menu-container'} onClick={this.onTabSelection.bind(this, 3)}>
            <div style={{fontSize: '20px', marginBottom: '2px'}}>{this.state.tabMenuSelect === 3 ? 'ℹ️' : '🔘'}</div>
            <span className={this.state.tabMenuSelect === 3 ? 'about-selected-label' : 'about-label'}>About</span>
          </div>
        </div>
      </div>
    );
  }
}

const stateProps = state => ({
  statistics: state.statistics
});

const dispatchProps = dispatch => ({
  fetchCoronaStatistics: () => dispatch(fetchCoronaStatistics()),
  showCountryStatistics: item => dispatch(showCountryStatistics(item)),
  setMapStyle: style => dispatch(setMapStyle(style)),
  setAction: action => dispatch(setAction(action))
});

export default connect(stateProps, dispatchProps)(CoronaStatisticsContainer);
