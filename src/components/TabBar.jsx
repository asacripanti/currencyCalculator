import React from 'react';
import { useState } from 'react';

function TabBar({tabs, activeTab, onTabChange}) {
    return (
        <div className="tabBarShell" role="tablist">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.label}
                    {tab.badge != null && <span className="badge">{tab.badge}</span>}
                </button>
            ))}
        </div>
    )
 
}

export default TabBar;