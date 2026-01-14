import React from 'react';

const KinsleyNumbers = ({ updated = false }) => {
  if (updated) {
    return (
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <img
          className="absolute right-0 top-1/4 w-32 opacity-20"
          src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
          alt="palm"
        />

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">400+</div>
              <div className="text-gray-600">Guests daily</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">14</div>
              <div className="text-gray-600">Professional chefs</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">600+</div>
              <div className="text-gray-600">Orders daily</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">4</div>
              <div className="text-gray-600">Сomfortable halls</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      className="elementor-element elementor-element-eaf6531 e-con-full e-flex e-con e-parent e-lazyloaded"
      data-id="eaf6531"
      data-element_type="container"
    >
      <div
        className="elementor-element elementor-element-262658f elementor-widget elementor-widget-kinsley-numbers"
        data-id="262658f"
        data-element_type="widget"
        data-widget_type="kinsley-numbers.default"
      >
        <div className="elementor-widget-container">
          <section className="knsl-transition-none knsl-p-0-100">
            <img
              className="knsl-deco-right br-lazy entered br-loaded"
              src="https://kinsley.bslthemes.com/wp-content/themes/kinsley/assets/img/palm.svg"
              decoding="async"
              alt="palm"
            />
            <div className="container">
              <div className="knsl-features-card knsl-counters-card knsl-scroll-animation knsl-active-el">
                <div className="row">
                  <div className="col-6 col-lg-3">
                    <div className="knsl-icon-box">
                      <span className="knsl-counter-number knsl-mb-10" data-count="400">400</span>
                      <span className="knsl-counter-number">+</span>
                      <h5>Guests daily</h5>
                    </div>
                  </div>

                  <div className="col-6 col-lg-3">
                    <div className="knsl-icon-box">
                      <span className="knsl-counter-number knsl-mb-10" data-count="14">14</span>
                      <h5>Professional chefs</h5>
                    </div>
                  </div>

                  <div className="col-6 col-lg-3">
                    <div className="knsl-icon-box">
                      <span className="knsl-counter-number knsl-mb-10" data-count="600">600</span>
                      <span className="knsl-counter-number">+</span>
                      <h5>Orders daily</h5>
                    </div>
                  </div>

                  <div className="col-6 col-lg-3">
                    <div className="knsl-icon-box">
                      <span className="knsl-counter-number knsl-mb-10" data-count="4">4</span>
                      <h5>Сomfortable halls</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default KinsleyNumbers;
